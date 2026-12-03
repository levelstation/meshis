# MeshCore 1.19.0 · aktueller Simulatorstand

3. Dezember 2026: Heltec dev5 · PREVIEW. Neu aus den gemeinsamen UI-Quellen kompiliert. 29 aktuelle Prüfgruppen für dieses Projekt bestanden; native/WASM-Vergleiche, PIN, Ton-/Sperrgesten und Wio-Laufschrift eingeschlossen. Funk, GPS und Speicher bleiben simuliert. Keine Geräteverbindung, keine Hardware geflasht; physische Tests stehen aus. Der vollständige MeshCore-Funkstack läuft nicht im Browser.

[Migration und Prüfstand](../../MESHCORE-1.19-MIGRATION.md) · [Build-Provenienz](BUILD-MANIFEST.json). Historische Prüfungen unten beziehen sich auf ihren angegebenen Stand.

---

# Heltec Browser-Vorschau – Testbericht

Status: VORSCHAU · 0.2.0-heltec-dev5 · 3. Dezember 2026.

MeshCore-Referenz: companion-v1.19.0 (`a2921870ce519bc05db29e1a8aa6d717ba19624c`). Funk, GPS und Speicherung sind im Simulator ersetzt; die eigentliche Firmware wird getrennt gebaut.

Native und WebAssembly verwenden denselben C++-Simulatoradapter, Menücode, PRG-Automaten, Telemetrieansichten und Framebuffer. PASS: 3297 Vergleiche von jeweils 1024 Pixelbytes und elf Zustandswerten, alle Menüs, Events, Vorlagen und Sperrzustände. Fester WASM-Heap: 16 MiB.

Die rohe Browser-Eingabe wird zusätzlich mit dem tatsächlichen WASM-Modell geprüft: Maus, Leertaste, Autorepeat, Fokusverlust, Pointer-Cancel, gleichzeitige Eingabegeräte, Sperre/RX und Reset. Der Browser enthält keine eigene Gesten- oder Menüimplementierung. Heltec und Wio bleiben getrennte Simulatorziele.

PIN: PASS – 55 Funktionsgruppen und 2257 zusätzliche native/WASM-Pixelvergleiche für Einrichtung, Bestätigung, Ändern/Entfernen, Fehlversuche, RX, Sperre und Neustart. Die PIN gilt nur in der aktuellen Browser-Sitzung.

Hardware: UNTESTED. R2/R8, tatsächlicher Bootloader und vorhandenes Speicherlayout: UNKNOWN. Keine Geräteports, kein Flash, kein Erase. RX-Pegel und Repeater sind Demodaten. Eine lokale TX-Annahme ist kein Zustellungs-ACK.

Siehe `UI-TEST-RESULT.json` für die automatisierten Browser-Eingabetests sowie `../../HELTEC-TEST-REPORT.md` für Mac/Firmware.
