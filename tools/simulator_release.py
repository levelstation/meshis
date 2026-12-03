"""Candidate simulator provenance; upstream radio/GPS remain mocked here."""
from pathlib import Path

def simulator_release(profile="wio"):
    root = Path(__file__).resolve().parents[1]
    lu_alert = (root / "firmware/ui/LuAlert.h").exists()
    version = "v0.2.0-heltec-dev5" if profile == "heltec" else ("v0.2.0-lu-alert-rc9" if lu_alert else "v0.2.0-alpha-rc9")
    return {
        "version": version,
        "status": "PREVIEW" if profile == "heltec" else "CANDIDATE",
        "meshcore_upstream": {"tag": "companion-v1.19.0", "commit": "a2921870ce519bc05db29e1a8aa6d717ba19624c"},
        "upstream_runtime_compiled": False,
        "simulation_boundary": "Shared custom UI/state machines; mocked radio, GPS and storage. Real MeshCore firmware builds are checked separately.",
        "hardware_flashed": False,
    }
