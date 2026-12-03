# Meshis · MeshCore 1.19.0

Stand: 3. Dezember 2026. Wio RC9; Heltec V4.3 OLED dev5 bleibt Vorschau. Basis: `companion-v1.19.0`, Commit `a2921870ce519bc05db29e1a8aa6d717ba19624c`.

PIN-Sperre, Wio-Laufschrift, Ton-/Sperrgesten und bestehende Kanäle bleiben erhalten. Firmware-Builds und Simulatorprüfungen bestanden; physische Tests stehen aus. Heltec-BINs sind getrennte R2-/R8-Anwendungsabbilder, keine vollständigen Erstinstallationspakete.

Mac-Apps: Apple Silicon, macOS 14+, ad-hoc signiert und nicht notarisiert. Simulatoren verwenden denselben eigenen UI-Code mit simuliertem Funk, GPS und Speicher.

Das Source-ZIP enthält Firmware-Overlay, Patches, gepinnte Setup-Skripte, Abhängigkeiten und Simulatorquellen mit eigener Dateiliste und SHA-256. Der Upstream-Checkout wird vom Setup auf den oben angegebenen Commit festgelegt. Website-Backend und Umgebungsdateien sind ausgeschlossen. Wio: `sh tools/build_firmware.sh`. Heltec: `sh tools/build_heltec.sh r2` bzw. `r8`. Mac: `sh simulator/build.sh`, Heltec zusätzlich mit `MESHIS_HELTEC_PRG=1`.
