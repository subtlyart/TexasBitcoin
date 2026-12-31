import unittest
from unittest.mock import patch

import verify_deployment as release

SHA = "a" * 40
OLD = "b" * 40


class DeploymentTests(unittest.TestCase):
    def setUp(self):
        for name in ("live_revision", "check_site", "deployment"):
            mock = patch.object(release, name)
            setattr(self, name, mock.start())
            self.addCleanup(mock.stop)
        self.live_revision.return_value = SHA
        self.deployment.return_value = ("success", "")
        self.check_site.return_value = "Verified exports"

    def test_preview_success(self):
        self.deployment.return_value = ("success", "https://example.vercel.app")
        passed, report = release.monitor(SHA, "Preview", (0,))
        self.assertTrue(passed)
        self.assertIn("https://example.vercel.app", report)
        self.live_revision.assert_not_called()
        self.check_site.assert_not_called()

    def test_preview_failure(self):
        self.deployment.return_value = ("failure", "")
        self.assertFalse(release.monitor(SHA, "Preview", (0, 0))[0])
        self.deployment.assert_called_once()

    def test_missing_record_with_healthy_site(self):
        self.deployment.return_value = ("no deployment", "")
        passed, report = release.monitor(SHA, "Production", (0,))
        self.assertFalse(passed)
        self.assertIn("no deployment", report)
        self.assertIn("Verified exports", report)

    def test_stale_site(self):
        self.live_revision.return_value = OLD
        passed, report = release.monitor(SHA, "Production", (0,))
        self.assertFalse(passed)
        self.assertIn(SHA, report)
        self.assertIn(OLD, report)
        self.check_site.assert_not_called()

    def test_delayed_alias_and_api_recovery(self):
        self.live_revision.side_effect = [OLD, SHA]
        self.deployment.side_effect = [OSError("unavailable"), ("success", "")]
        self.assertTrue(release.monitor(SHA, "Production", (0, 0))[0])
        self.check_site.assert_called_once_with(SHA)

    def test_release_check_failure(self):
        self.check_site.side_effect = release.subprocess.CalledProcessError(
            1, "check-release", stderr="Export mismatch")
        passed, report = release.monitor(SHA, "Production", (0,))
        self.assertFalse(passed)
        self.assertIn("Export mismatch", report)


class RecordTests(unittest.TestCase):
    @patch.object(release, "api")
    def test_only_exact_vercel_record(self, api):
        record = dict(sha=SHA, environment="Preview", creator={"login": "vercel[bot]"}, id=42)
        api.side_effect = [[dict(record, environment="Production"), dict(record, sha=OLD),
                            dict(record, creator={"login": "other"}), record], []]
        self.assertEqual(release.deployment(SHA, "Preview"), ("no status", ""))
        api.assert_called_with("deployments/42/statuses?per_page=1")
