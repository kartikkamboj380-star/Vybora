"""Privacy and network configuration guards.

These files are easy to break by accident and the damage is invisible until a session
cookie shows up in someone's cloud backup, or a first-party host quietly starts speaking
cleartext. The tests below keep the two rules that actually matter:

1. anything that can carry a session or a credential is excluded from cloud backup and
   device-to-device transfer;
2. every first-party public service refuses cleartext, while LAN self-hosting stays usable.
"""

from pathlib import Path
import sys
import unittest
import xml.etree.ElementTree as ElementTree

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from check_android_resources import PROJECT

XML_DIR = PROJECT / "app/src/main/res/xml"
MANIFEST = PROJECT / "app/src/main/AndroidManifest.xml"

# Paths and preference files that must never be restored from a backup.
SENSITIVE_EXCLUSIONS = [
    ("file", "./datastore"),  # innerTubeCookie, visitorData, dataSyncId, Discord tokens
    ("root", "./app_webview"),  # OAuth cookies left behind by the WebView
    ("sharedpref", "jellyfin_prefs.xml"),
    ("sharedpref", "navidrome_prefs.xml"),
    ("sharedpref", "automotive_artwork_secret.xml"),
]

# First-party public services: TLS only.
TLS_ONLY_DOMAINS = [
    "youtube.com",
    "googlevideo.com",
    "discord.com",
    "github.com",
    "githubusercontent.com",
]

ANDROID_NS = "{http://schemas.android.com/apk/res/android}"


def excluded(rule_parent):
    return {
        (exclude.get("domain"), exclude.get("path"))
        for exclude in rule_parent.findall("exclude")
    }


def load(name):
    return ElementTree.parse(XML_DIR / name).getroot()


class BackupRulesTest(unittest.TestCase):
    def test_legacy_backup_rules_exclude_sessions(self):
        excluded_paths = excluded(load("backup_rules.xml"))
        for sensitive in SENSITIVE_EXCLUSIONS:
            with self.subTest(entry=sensitive):
                self.assertIn(sensitive, excluded_paths)

    def test_data_extraction_rules_exclude_sessions_from_cloud_and_transfer(self):
        root = load("data_extraction_rules.xml")
        for section in ("cloud-backup", "device-transfer"):
            with self.subTest(section=section):
                parent = root.find(section)
                self.assertIsNotNone(parent, f"{section} section is missing")
                excluded_paths = excluded(parent)
                for sensitive in SENSITIVE_EXCLUSIONS:
                    self.assertIn(sensitive, excluded_paths)

    def test_manifest_points_at_the_rules(self):
        manifest = ElementTree.parse(MANIFEST).getroot()
        application = manifest.find("application")
        self.assertEqual(application.get(ANDROID_NS + "fullBackupContent"), "@xml/backup_rules")
        self.assertEqual(
            application.get(ANDROID_NS + "dataExtractionRules"), "@xml/data_extraction_rules"
        )


class NetworkSecurityConfigTest(unittest.TestCase):
    def test_first_party_hosts_refuse_cleartext(self):
        root = load("network_security_config.xml")
        denied = set()
        for config in root.findall("domain-config"):
            if config.get("cleartextTrafficPermitted") != "false":
                continue
            for domain in config.findall("domain"):
                denied.add((domain.text or "").strip().lower())

        for host in TLS_ONLY_DOMAINS:
            with self.subTest(host=host):
                self.assertIn(host, denied)

    def test_debug_builds_may_trust_user_cas_but_releases_may_not(self):
        root = load("network_security_config.xml")
        base = root.find("base-config")
        self.assertIsNotNone(base)
        base_sources = {cert.get("src") for cert in base.iter("certificates")}
        self.assertEqual(base_sources, {"system"})

        debug = root.find("debug-overrides")
        self.assertIsNotNone(debug, "debug-overrides should let debug builds use a local proxy")
        debug_sources = {cert.get("src") for cert in debug.iter("certificates")}
        self.assertIn("user", debug_sources)

    def test_every_domain_config_states_its_policy_explicitly(self):
        root = load("network_security_config.xml")
        for config in root.findall("domain-config"):
            with self.subTest(config=ElementTree.tostring(config, encoding="unicode")[:60]):
                self.assertIn(
                    config.get("cleartextTrafficPermitted"),
                    {"true", "false"},
                    "a domain-config without an explicit cleartext policy is a silent default",
                )


class PermissionTest(unittest.TestCase):
    def test_permissions_without_a_code_path_are_not_requested(self):
        manifest = ElementTree.parse(MANIFEST).getroot()
        requested = {
            permission.get(ANDROID_NS + "name")
            for permission in manifest.findall("uses-permission")
        }
        # Neither of these is used by the app any more; keeping them would only widen the
        # permission surface (system settings writes / APK installs).
        self.assertNotIn("android.permission.WRITE_SETTINGS", requested)
        self.assertNotIn("android.permission.REQUEST_INSTALL_PACKAGES", requested)


if __name__ == "__main__":
    unittest.main()
