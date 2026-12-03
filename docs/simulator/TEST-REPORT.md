# MeshCore 1.19.0 · aktueller Simulatorstand

3. Dezember 2026: Wio RC9. Neu aus den gemeinsamen UI-Quellen kompiliert. 29 aktuelle Prüfgruppen für dieses Projekt bestanden; native/WASM-Vergleiche, PIN, Ton-/Sperrgesten und Wio-Laufschrift eingeschlossen. Funk, GPS und Speicher bleiben simuliert. Keine Geräteverbindung, keine Hardware geflasht; physische Tests stehen aus. Der vollständige MeshCore-Funkstack läuft nicht im Browser.

[Migration und Prüfstand](../MESHCORE-1.19-MIGRATION.md) · [Build-Provenienz](BUILD-MANIFEST.json). Historische Prüfungen unten beziehen sich auf ihren angegebenen Stand.

---

# Browser-Simulation · PIN-Version

26. November 2026. Wio Tracker L1 Pro, 128 × 64 Pixel, 1024-Byte-Framebuffer.

PASS: 2175 bestehende native/WASM-Vergleiche und 969 zusätzliche PIN-Pixelvergleiche. In 55 PIN-Funktionsgruppen wurden Einrichtung mit Wiederholung, führende Nullen, Abbrechen, falsche Codes und Wartezeit, Ändern/Entfernen mit altem Code, gesperrter Neustart, weiterlaufender RX und blockierter TX geprüft. Vergangene Ziffern sind maskiert; die aktuelle Ziffer bleibt zum Bearbeiten sichtbar.

Die Browseransicht kompiliert den gemeinsamen C++-Simulator. JavaScript liefert Eingaben und zeichnet den Framebuffer; es implementiert keine eigene PIN-Prüfung. Die Bridge gibt nur PIN-Aktivierung/Eingabestatus/Phase aus, keine Ziffern oder gespeicherten Prüfdaten. RESET erhält die PIN dieser Sitzung; Neuladen startet eine neue Sitzung ohne voreingestellten Code. Der WASM-Heap bleibt auf 16 MiB begrenzt.

Keine Geräteverbindung und kein echter Funkverkehr. Physische Tests der neuen PIN-Funktion stehen aus; keine Hardware wurde geflasht. Heltec bleibt ein eigener Vorschau-Simulator mit PRG-Eingabe.


## Wio-Laufschrift · 26. November 2026

Die Browser-Version enthält dieselbe C++-Laufschrift wie die Wio-Firmware.
`?demo=scroll` und die Schaltflächen „Demo: lange Texte“ / „Langer Repeatername“
zeigen ausdrücklich lokale Demodaten. Vier feste C++-Beispiele prüfen Nachricht,
Nachrichten-Vorschau, Repeater- und Kontaktnamen, ohne echte Funkpakete.

72 zusätzliche native/WASM-Framebuffer-Vergleiche und 60 Funktionsgruppen bestanden:
Anfangspause, Bewegung nach links, vollständiges Textende, Endpause, Wiederholung,
Neustart nach Auswahl/Empfang sowie PIN, gesperrter Empfang und Reset.
Die vorhandenen Wio-PIN- und Simulator-Regressionen bestanden ebenfalls.
Heltec-Dateien einschließlich WebAssembly wurden nicht verändert.
