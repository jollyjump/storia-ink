# Vision-Schicht - Architektur-Notiz

Status: geparkt, nicht gebaut. Zum Wiederaufgreifen, wenn die Datenschwellen unten erreicht sind.

---

## Korrektur zur ersten Fassung

Die erste Fassung dieser Notiz argumentierte dafür, storia.ink und Smash the
Trash als getrennte Projekte zu führen. Das war falsch, und Ben hat es zu Recht
verworfen.

Die Begründung dagegen: Steffen nennt "zu viele Ideen gleichzeitig" selbst als
einen seiner Blocker. Drei getrennte Webauftritte hätten seine Zersplitterung
ins Fundament eingebaut. Ein Mensch mit Visionen braucht ein Sprachrohr, keine
Kanalstruktur.

Was von der ursprünglichen Unterscheidung bleibt, ist eine reine
Implementierungsfrage innerhalb einer Seite: die Kartendaten sind
nutzergeneriert, anonym und strukturiert (Supabase), die Geschichten sind von
Steffen verfasst und redaktionell (`js/stories.js`, statisch). Zwei
Datenhaltungen, ein Auftritt.

Aktuelle Struktur: `storia.ink` ist das Dach, `/map/` eine Sektion darunter.

---

## Was die Vision-Schicht ist

Kein eigenes Modul und kein zweites Produkt, sondern eine Auswertungs- und
Erzählschicht über denselben Daten, die die Karte ohnehin erzeugt.

Steffens Vision lautet: Menschen übernehmen Verantwortung und vertrauen ihrer
eigenen Wirksamkeit. Jedes Vorher-Nachher-Paar auf der Karte ist ein
dokumentierter Einzelfall genau davon. Die Vision-Schicht macht aus vielen
Einzelfällen einen sichtbaren Beleg. Sie behauptet nichts, sie zählt.

Das ist zugleich die Antwort auf seine eigene unbeantwortete Interviewfrage -
"was müsste in 5 Jahren wahr sein" - in Zahlen statt in Stimmung.

Sie wird die Seite `/impact/` unter demselben Dach, mit demselben Header und
derselben Sprachumschaltung.

## Was sie konkret rendert

1. **Kennzahlen.** Gemeldet, bereinigt, Bereinigungsquote, gebaute Projekte,
   Anzahl beteiligter Personen, Median-Dauer von Meldung bis Bereinigung.
2. **Vorher-Nachher-Galerie.** Das stärkste Material, das das Projekt hat, und
   das einzige, das sich von selbst weiterverbreitet. Teilbar als Einzelbildpaar.
3. **Zeitverlauf.** Karte oder Balken pro Monat. Zeigt, ob es eine laufende
   Sache ist oder ein einmaliger Ausbruch. Für Steffen die ehrlichste Metrik.
4. **Persönliche Spur.** "Du hast 4 Stellen bereinigt." Trifft sein Kernthema -
   individuelle Wirksamkeit sichtbar machen - direkter als jede Gesamtzahl.
5. **Beitrag.** Der einzige messbare Punkt seiner Fünf-Jahres-Antwort war, dass
   Menschen freiwillig beitragen. Spenden- oder Materialhaken, später.

## Ab wann sich was lohnt

| Baustein | Frühestens sinnvoll ab |
|---|---|
| Vorher-Nachher-Galerie | 10 bereinigte Paare |
| Kennzahlen-Seite | 50 Pins, davon 20 bereinigt |
| Zeitverlauf | 3 Monate laufender Betrieb |
| Persönliche Spur | sobald Identität existiert (siehe unten) |
| Beitrag / Spenden | laufender Betrieb + rechtlicher Träger |

Unterhalb dieser Schwellen zeigt die Seite Nullen und wirkt wie ein aufgegebenes
Projekt. Das ist schädlicher als sie gar nicht zu haben.

## Was das Schema heute schon trägt

Für Kennzahlen, Galerie und Zeitverlauf ist alles da: `created_at`,
`resolved_at`, `kind`, `status`, `photo_before`, `photo_after`, `author_name`.
Kein Vorbau nötig.

**Eine Ausnahme:** die persönliche Spur braucht eine stabile Identität pro
Person. Die lässt sich nachträglich nicht rekonstruieren - für alle bis dahin
angelegten Einträge wäre sie für immer leer. Das ist der einzige Punkt, der jetzt
entschieden werden muss, nicht später.

Billigste Variante ohne Login: eine anonyme Zufalls-ID im localStorage des
Geräts, gespeichert in einer zusätzlichen Spalte `author_token text`. Kostet eine
Zeile SQL und drei Zeilen JS, kein Account, kein Passwort, keine
Datenschutzfolgen. Nachteil: gerätegebunden, geht bei Handywechsel verloren.
Für den Zweck reicht das.

## Offene Entscheidungen

1. `author_token` jetzt aufnehmen oder die persönliche Spur dauerhaft streichen?
   Ein Dazwischen gibt es nicht.
2. Rechtlicher Träger für Geldflüsse (in Bulgarien üblicherweise ein Сдружение).
   Erst relevant bei Punkt 5, aber langer Vorlauf.
3. Wer schreibt die erzählenden Texte? Das ist Steffens Stärke und eine echte
   Aufgabe für ihn, die kein Coden erfordert.
