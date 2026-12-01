// "So lesen Sie Ihr Ergebnis": shown below the overview on the result page and in the PDF.
// The bands follow @alheimsins/bigfive-calculate-score: the average answer per question decides,
// above 3 is "hoch", below 3 "niedrig", exactly 3 "mittel" (72 of 120, 12 of 20 for a facet).
const READING_GUIDE = {
  de: {
    label: 'So lesen Sie Ihr Ergebnis',
    items: [
      'Score: die Summe Ihrer Antworten. Jede Dimension umfasst 24 Aussagen, bewertet von 1 bis 5 – also 24 bis 120 Punkte. Jede Facette umfasst 4 Aussagen, also 4 bis 20 Punkte.',
      'Ausprägung: „hoch“ bedeutet, dass Sie den Aussagen im Durchschnitt eher zugestimmt haben (mehr als 72 Punkte), „niedrig“, dass Sie eher nicht zugestimmt haben (weniger als 72). „Mittel“ steht genau in der Mitte. Werte nahe 72 sind deshalb nur schwach ausgeprägt.',
      'Kein Vergleich mit anderen: Der Score ist weder Prozentrang noch Note. Er beschreibt Ihre Selbsteinschätzung, nicht Ihre Position im Vergleich zu anderen Menschen.',
      'Kein Gut oder Schlecht: Jede Ausprägung bringt Stärken und Risiken mit sich – welche überwiegen, hängt von Aufgabe und Situation ab.',
      'Momentaufnahme: Das Ergebnis spiegelt Ihre aktuelle Selbstsicht wider. Nutzen Sie es als Anstoß zur Reflexion, nicht als Urteil. Der Test ist kein diagnostisches Verfahren.'
    ]
  }
}

export function getReadingGuide (language) {
  return READING_GUIDE[language] || null
}
