# MeshCore v1.19.0 — meshis: öffentliche Testkandidaten

Stand: 3. Dezember 2026. Basis: `companion-v1.19.0`, Commit `a2921870ce519bc05db29e1a8aa6d717ba19624c`.

Wio: **v0.2.0-alpha-rc9**. Heltec V4.3 OLED: **dev5 · Vorschau**, getrennte R2-/R8-Builds. Bisher veröffentlichte Dateien bleiben erhalten. Diese öffentlichen Testkandidaten wurden gebaut und in Software geprüft. Neue physische Tests stehen aus; kein Gerät wurde geflasht. [Versionierte Downloads](downloads/meshcore-1.19/) · [Prüfsummen](downloads/meshcore-1.19/SHA256SUMS).

Erhalten: 2× MENU Ton, 3× MENU innerhalb 1200 ms Sperre, optionale vierstellige PIN, 16 Meshis bzw. LU-Alert-Branding, Wio-Laufschrift und LU-Empfangskanäle. Heltec verwendet weiter die PRG-Taste; der Tonstatus ist dort eine logische Einstellung, ohne Annahme eines eingebauten Buzzers.

## Geprüft

- Wio sowie Heltec R2/R8: alle drei Firmware-Builds erfolgreich; Wio BIN/UF2/Anwendungs-DFU und Speichergrenzen geprüft, Heltec Anwendungs-Images, Prüfsummen und Partitionen geprüft.
- 29 aktuelle Simulator-Prüfgruppen erfolgreich: native/WASM-Pixelvergleich, PIN, Ton-/Sperrgesten, gesperrtes Quick TX, simulierter RX und Wio-Laufschrift. Die Simulation ersetzt Funk/GPS/Speicher durch Testadapter.
- Tatsächliche Firmware-UI-Codeabschnitte mit echten KeyLock-/PRG-/QuickTx-Klassen unter ASan/UBSan geprüft. Heltec-Zurück wird einmal verarbeitet; Tonstatus wird gespeichert.
- Tatsächlicher GPS-Provider mit MicroNMEA und mit/ohne GPS_GUARD geprüft: ungültiges Datum, Prüfsummen, verworfene Sprünge, Kursalter und Fixvalidität. Offizielle GPS-/ACK-Korrekturen erhalten.
- 20 PIN-/Speicherfehlerfälle mit tatsächlichem Serializer und DataStore erfolgreich. Vorhandene PIN-Schlüssel beibehalten; kein automatisches Formatieren bei Mountfehlern.

## Grenzen

Die neuen Builds wurden nicht auf Geräten getestet. BLE, Funkkompatibilität, Display und Stromverbrauch benötigen einen physischen Test. Heltec bleibt Vorschau; die physische R2-/R8-Zuordnung bleibt unbestätigt. Heltec-Pakete enthalten nur die Anwendung, keinen neuen Bootloader.

Ein optionaler historischer Simulatorlauf ohne Live-Radio-Modus hat veraltete Pixelreferenzen und besteht weiterhin nicht. Diese Referenzen wurden nicht neu freigegeben. Die aktuellen oben aufgeführten Prüfungen sind davon getrennt; Bericht: `build/meshcore-v119/simulator/LEGACY-BASELINE-CHECK.json` im Entwicklungsworkspace.

## Wiederaufbau

`sh tools/build_firmware.sh` baut Wio. `sh tools/build_heltec.sh r2` bzw. `r8` baut die Heltec-Vorschau. Die Setup-Skripte verwenden den neuen kombinierten Patch `patches/meshis-v119.patch` und den schmalen Heltec-Board-Patch. Abweichende Quell-Checkouts werden nicht zurückgesetzt.

Details: `firmware/UPSTREAM.json`, `docs/MESHCORE-1.19-TEST-REPORT.json` und `docs/MESHCORE-1.19-SOURCE-SHA256SUMS`. Ältere Test-/Downloadberichte beziehen sich auf ihre jeweiligen historischen Versionen.
