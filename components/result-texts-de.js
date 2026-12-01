// Überarbeitete deutsche Auswertungstexte. Sie ersetzen die Texte aus
// @alheimsins/b5-result-text (dort Du-Form, teils maschinell übersetzt), Werte und Facetten-
// Zuordnung kommen weiter aus der Bibliothek.
//
// Aufbau je Dimension:
//   title, shortDescription  – Überschrift und Kurzbeschreibung
//   description              – Erklärung der Dimension, Absätze mit <br /><br /> getrennt
//   results.low|neutral|high – persönliches Ergebnis (fett über der Beschreibung)
//   facets[1..6]             – Titel und Text der sechs Facetten
// Die Facetten-Nummern entsprechen IPIP-NEO-120.

const PARAGRAPH = '<br /><br />'

export const RESULT_TEXTS_DE = {
  N: {
    title: 'Neurotizismus',
    shortDescription: 'Neurotizismus beschreibt, wie stark und wie lange Sie auf Belastungen mit unangenehmen Gefühlen reagieren. Der Gegenpol heißt emotionale Stabilität.',
    description: [
      'Alle Menschen erleben Anspannung, Ärger oder Niedergeschlagenheit. Neurotizismus beschreibt, wie leicht solche Gefühle ausgelöst werden, wie intensiv sie sind und wie schnell sie wieder abklingen.',
      'Menschen mit hohen Werten nehmen Belastungen früher und stärker wahr. Alltägliche Schwierigkeiten wirken auf sie eher bedrohlich, und schlechte Stimmung hält länger an. Diese Empfindsamkeit hat auch eine Kehrseite: Wer Risiken früh spürt, bereitet sich oft gründlicher vor und nimmt Warnsignale ernst.',
      'Menschen mit niedrigen Werten bleiben auch unter Druck meist ruhig und finden schnell wieder ins Gleichgewicht. Sie laufen eher Gefahr, Belastungen bei sich oder anderen zu unterschätzen.',
      'Der Test ist kein diagnostisches Verfahren. Ein hoher Wert bedeutet keine psychische Erkrankung, sondern beschreibt eine Tendenz im Erleben.'
    ].join(PARAGRAPH),
    results: {
      low: 'Ihr Wert für Neurotizismus ist niedrig. Sie wirken ausgeglichen und gelassen und lassen sich auch in Situationen, die andere als sehr belastend erleben, selten aus der Ruhe bringen.',
      neutral: 'Ihr Wert für Neurotizismus liegt im mittleren Bereich. Belastende oder frustrierende Situationen setzen Ihnen zu, in der Regel behalten Sie Ihre Gefühle aber im Griff und bleiben handlungsfähig.',
      high: 'Ihr Wert für Neurotizismus ist hoch. Sie reagieren auf Druck und Belastungen schneller und intensiver als die meisten Menschen, auch bei alltäglichen Anforderungen. Andere erleben Sie vermutlich als feinfühlig und emotional.'
    },
    facets: {
      1: {
        title: 'Ängstlichkeit',
        text: 'Hohe Werte: häufige Anspannung und Sorge, das Gefühl, dass bald etwas schiefgehen könnte – bezogen auf bestimmte Situationen oder ganz allgemein. Niedrige Werte: meist ruhig, unbesorgt und furchtlos.'
      },
      2: {
        title: 'Reizbarkeit',
        text: 'Hohe Werte: schneller Ärger, wenn Dinge nicht wie erwartet laufen oder man sich ungerecht behandelt fühlt. Ob der Ärger nach außen gezeigt wird, hängt stark von der Verträglichkeit ab. Niedrige Werte: selten und kaum verärgert.'
      },
      3: {
        title: 'Niedergeschlagenheit',
        text: 'Hohe Werte: Neigung zu Traurigkeit, Mutlosigkeit und wenig Antrieb, Dinge anzupacken. Niedrige Werte: solche Stimmungen treten selten auf. Diese Facette beschreibt eine Tendenz und ist keine Diagnose.'
      },
      4: {
        title: 'Befangenheit',
        text: 'Hohe Werte: starke Beschäftigung damit, wie man auf andere wirkt, Sorge vor Kritik oder Blamage und Unsicherheit in Gesellschaft. Niedrige Werte: sozial unbefangen, wenig beeindruckt von der Bewertung anderer.'
      },
      5: {
        title: 'Unmäßigkeit',
        text: 'Hohe Werte: starke Bedürfnisse und Impulse, denen schwer zu widerstehen ist; die schnelle Belohnung wiegt oft schwerer als das langfristige Ziel. Niedrige Werte: Versuchungen lassen sich leicht kontrollieren.'
      },
      6: {
        title: 'Verletzlichkeit',
        text: 'Hohe Werte: unter Druck schnell überfordert, verunsichert oder hilflos. Niedrige Werte: auch in Stresssituationen zuversichtlich, gefasst und klar im Denken.'
      }
    }
  },
  E: {
    title: 'Extraversion',
    shortDescription: 'Extraversion beschreibt, wie stark Sie sich der Außenwelt zuwenden und wie viel Anregung durch andere Menschen Sie suchen.',
    description: [
      'Extravertierte Menschen sind gern unter Leuten, voller Energie und erleben häufig positive Gefühle. Sie greifen neue Gelegenheiten begeistert auf, reden in Gruppen viel, setzen sich durch und stehen gern im Mittelpunkt.',
      'Introvertierte Menschen sind ruhiger, zurückhaltender und überlegter. Sie brauchen weniger äußere Anregung und schöpfen Kraft eher aus Zeit für sich. Das ist weder Schüchternheit noch Niedergeschlagenheit.',
      'Zurückhaltung wird manchmal als Desinteresse oder Distanz missverstanden. Viele introvertierte Menschen sind im Kontakt herzlich und aufmerksam, gehen aber seltener von sich aus auf andere zu.'
    ].join(PARAGRAPH),
    results: {
      low: 'Ihr Wert für Extraversion ist niedrig. Sie sind eher zurückhaltend, ruhig und überlegt, schätzen Zeit für sich und pflegen lieber wenige, enge Kontakte als viele lose.',
      neutral: 'Ihr Wert für Extraversion liegt im mittleren Bereich. Sie sind gern mit anderen zusammen, brauchen aber auch Zeit für sich und können sich auf beide Situationen gut einstellen.',
      high: 'Ihr Wert für Extraversion ist hoch. Sie sind gesellig, kontaktfreudig und energiegeladen, gehen offen auf andere zu und verbringen Ihre Zeit am liebsten mit Menschen.'
    },
    facets: {
      1: {
        title: 'Herzlichkeit',
        text: 'Hohe Werte: echtes, sichtbares Interesse an anderen, schnelle Kontakte und leicht entstehende enge Beziehungen. Niedrige Werte: nicht unbedingt kühl, aber zurückhaltender und von anderen anfangs als distanziert wahrgenommen.'
      },
      2: {
        title: 'Geselligkeit',
        text: 'Hohe Werte: die Gesellschaft vieler Menschen wirkt anregend und belohnend, Trubel macht Freude. Niedrige Werte: größere Gruppen werden schnell anstrengend, das Bedürfnis nach Rückzug und Ruhe ist größer.'
      },
      3: {
        title: 'Durchsetzungsfähigkeit',
        text: 'Hohe Werte: sagt offen die eigene Meinung, übernimmt gern das Kommando und führt in Gruppen. Niedrige Werte: hält sich mit Wortbeiträgen zurück und überlässt anderen die Führung.'
      },
      4: {
        title: 'Aktivität',
        text: 'Hohe Werte: hohes Tempo, viele Vorhaben gleichzeitig, ständig in Bewegung. Niedrige Werte: ruhigeres, gleichmäßigeres Tempo mit mehr Pausen.'
      },
      5: {
        title: 'Erlebnishunger',
        text: 'Hohe Werte: Bedürfnis nach Abwechslung und Nervenkitzel, ohne starke Reize schnell gelangweilt, Bereitschaft zum Risiko. Niedrige Werte: Lärm und Hektik werden eher als störend erlebt, Nervenkitzel wird gemieden.'
      },
      6: {
        title: 'Frohsinn',
        text: 'Hohe Werte: häufig gute Laune, Begeisterung, Optimismus und Freude. Niedrige Werte: weniger überschwänglich, positive Gefühle werden ruhiger erlebt. Negative Gefühle gehören zur Dimension Neurotizismus.'
      }
    }
  },
  O: {
    title: 'Offenheit für Erfahrungen',
    shortDescription: 'Offenheit für Erfahrungen beschreibt, wie neugierig Sie auf Neues sind – von Ideen über Kunst bis zu ungewohnten Erlebnissen.',
    description: [
      'Offene Menschen sind wissbegierig, fantasievoll und empfänglich für Kunst und Schönheit. Sie nehmen ihre Gefühle bewusst wahr, denken gern unkonventionell und hinterfragen Gewohntes.',
      'Weniger offene Menschen bevorzugen das Vertraute, Konkrete und Praktische. Sie schätzen Bewährtes, gehen Veränderungen mit Vorsicht an und halten sich eher an klare Regeln.',
      'Keiner der beiden Pole ist besser. Hohe Offenheit hilft bei neuartigen, unübersichtlichen Aufgaben, niedrige Offenheit bei Tätigkeiten, die Verlässlichkeit, Routine und konsequentes Vorgehen nach Standard verlangen.'
    ].join(PARAGRAPH),
    results: {
      low: 'Ihr Wert für Offenheit ist niedrig. Sie denken eher konkret und pragmatisch, schätzen Bewährtes und Klarheit und stehen ungewohnten Ideen und Vorgehensweisen zunächst skeptisch gegenüber.',
      neutral: 'Ihr Wert für Offenheit liegt im mittleren Bereich. Sie schätzen Bewährtes, sind aber auch bereit, Neues auszuprobieren, wenn es Ihnen sinnvoll erscheint.',
      high: 'Ihr Wert für Offenheit ist hoch. Sie sind neugierig, ideenreich und offen für Neues, mögen Abwechslung und denken gern über Gewohntes hinaus.'
    },
    facets: {
      1: {
        title: 'Fantasie',
        text: 'Hohe Werte: lebhafte Vorstellungskraft, Gedanken schweifen gern ab, die innere Welt wird als Bereicherung erlebt. Niedrige Werte: bleibt lieber bei den Tatsachen und im Hier und Jetzt.'
      },
      2: {
        title: 'Ästhetisches Empfinden',
        text: 'Hohe Werte: starkes Interesse an Kunst, Musik, Literatur und Natur, Schönheit wird intensiv erlebt. Niedrige Werte: geringeres Interesse an künstlerischen Dingen.'
      },
      3: {
        title: 'Gefühlsoffenheit',
        text: 'Hohe Werte: eigene Gefühle werden bewusst wahrgenommen und können gut benannt und ausgedrückt werden. Niedrige Werte: Gefühle werden weniger beachtet und seltener offen gezeigt.'
      },
      4: {
        title: 'Abenteuerlust',
        text: 'Hohe Werte: Freude daran, Neues auszuprobieren, an unbekannte Orte zu reisen und Gewohnheiten zu ändern. Niedrige Werte: Vorliebe für Vertrautes und feste Abläufe.'
      },
      5: {
        title: 'Wissbegier',
        text: 'Hohe Werte: Freude am Denken, an neuen Ideen und abstrakten Fragen, gern auch in Diskussionen. Niedrige Werte: Vorliebe für praktische, greifbare Aufgaben statt theoretischer Gedankenspiele. Diese Facette misst Denkstil, nicht Intelligenz.'
      },
      6: {
        title: 'Wertoffenheit',
        text: 'Hohe Werte: Bereitschaft, Autoritäten, Regeln und Traditionen zu hinterfragen und Veränderungen anzustoßen. Niedrige Werte: Wertschätzung von Ordnung, Tradition und Stabilität, Respekt vor bestehenden Regeln.'
      }
    }
  },
  A: {
    title: 'Verträglichkeit',
    shortDescription: 'Verträglichkeit beschreibt, wie stark Sie auf Kooperation, Rücksicht und ein gutes Miteinander setzen.',
    description: [
      'Verträgliche Menschen sind freundlich, hilfsbereit und kompromissbereit. Sie vertrauen anderen, nehmen Rücksicht und stellen die eigenen Interessen auch einmal zurück. Sie erleben andere Menschen grundsätzlich als ehrlich und wohlmeinend.',
      'Weniger verträgliche Menschen stellen eigene Interessen und sachliche Ziele stärker in den Vordergrund. Sie sind skeptischer, direkter und scheuen keinen Konflikt.',
      'Beide Seiten haben ihren Wert. Hohe Verträglichkeit stärkt Zusammenarbeit und Teamklima. Niedrige Verträglichkeit hilft dort, wo harte, sachliche Entscheidungen nötig sind – etwa in Verhandlungen, bei Kritik oder in der Triage.'
    ].join(PARAGRAPH),
    results: {
      low: 'Ihr Wert für Verträglichkeit ist niedrig. Sie treten direkt und sachorientiert auf, scheuen keine Auseinandersetzung und vertreten Ihre Interessen konsequent. Andere erleben Sie mitunter als kritisch oder kühl.',
      neutral: 'Ihr Wert für Verträglichkeit liegt im mittleren Bereich. Sie sind in der Regel freundlich und kooperativ, können aber auch klar widersprechen und Ihre Position durchsetzen, wenn es darauf ankommt.',
      high: 'Ihr Wert für Verträglichkeit ist hoch. Sie sind zugewandt, hilfsbereit und kooperativ, achten auf die Bedürfnisse anderer und gelten als angenehm und verlässlich im Umgang.'
    },
    facets: {
      1: {
        title: 'Vertrauen',
        text: 'Hohe Werte: geht davon aus, dass die meisten Menschen ehrlich und gutwillig sind. Niedrige Werte: begegnet anderen zunächst misstrauisch und prüft ihre Absichten.'
      },
      2: {
        title: 'Aufrichtigkeit',
        text: 'Hohe Werte: offen, ehrlich und geradlinig, ohne Taktieren. Niedrige Werte: gibt nicht alles von sich preis und setzt Taktik ein, wenn es nützt – meist aus Vorsicht, nicht aus Unehrlichkeit.'
      },
      3: {
        title: 'Hilfsbereitschaft',
        text: 'Hohe Werte: hilft gern und erlebt es als erfüllend, für andere da zu sein. Niedrige Werte: hilft weniger selbstverständlich und empfindet Hilfeersuchen eher als Belastung.'
      },
      4: {
        title: 'Entgegenkommen',
        text: 'Hohe Werte: meidet Konfrontation, sucht Kompromisse und stellt eigene Bedürfnisse zurück. Niedrige Werte: setzt sich auch gegen Widerstand durch und geht Konflikten nicht aus dem Weg.'
      },
      5: {
        title: 'Bescheidenheit',
        text: 'Hohe Werte: stellt sich ungern in den Vordergrund und spricht wenig über eigene Leistungen. Niedrige Werte: tritt selbstbewusst auf und zeigt die eigenen Fähigkeiten offen. Niedrige Werte bedeuten nicht automatisch Überheblichkeit.'
      },
      6: {
        title: 'Mitgefühl',
        text: 'Hohe Werte: lässt sich vom Leid anderer berühren und möchte helfen. Niedrige Werte: bleibt sachlich und urteilt eher nach Fakten als nach Gefühl.'
      }
    }
  },
  C: {
    title: 'Gewissenhaftigkeit',
    shortDescription: 'Gewissenhaftigkeit beschreibt, wie planvoll, sorgfältig und zielstrebig Sie handeln und wie gut Sie Ihre Impulse steuern.',
    description: [
      'Gewissenhafte Menschen planen voraus, arbeiten sorgfältig und bleiben dran, bis eine Aufgabe erledigt ist. Sie gelten als zuverlässig und erreichen ihre Ziele oft durch Ausdauer und Disziplin.',
      'Weniger gewissenhafte Menschen handeln spontaner und flexibler. Sie reagieren schnell auf Veränderungen und lassen sich nicht durch Pläne einengen, verlieren aber leichter den Überblick über Termine, Details und lange Vorhaben.',
      'Sehr hohe Werte können in Perfektionismus und Überlastung kippen, sehr niedrige in Unzuverlässigkeit. Entscheidend ist, die eigene Ausprägung zu kennen und gezielt auszugleichen.'
    ].join(PARAGRAPH),
    results: {
      low: 'Ihr Wert für Gewissenhaftigkeit ist niedrig. Sie handeln gern spontan und flexibel und legen sich ungern früh fest. Struktur, Ordnung und langfristige Planung fallen Ihnen weniger leicht.',
      neutral: 'Ihr Wert für Gewissenhaftigkeit liegt im mittleren Bereich. Sie sind im Großen und Ganzen zuverlässig und organisiert, können aber auch flexibel reagieren und Pläne situativ anpassen.',
      high: 'Ihr Wert für Gewissenhaftigkeit ist hoch. Sie setzen sich klare Ziele, arbeiten strukturiert und ausdauernd daran und gelten als zuverlässig und sorgfältig.'
    },
    facets: {
      1: {
        title: 'Selbstwirksamkeit',
        text: 'Hohe Werte: Vertrauen in die eigene Fähigkeit, Aufgaben zu bewältigen, und das Gefühl, das eigene Leben im Griff zu haben. Niedrige Werte: Zweifel an den eigenen Fähigkeiten und das Gefühl, Situationen weniger steuern zu können.'
      },
      2: {
        title: 'Ordnungsliebe',
        text: 'Hohe Werte: mag Ordnung, Listen, Pläne und feste Abläufe. Niedrige Werte: kommt mit Unordnung gut zurecht und arbeitet eher frei als nach Plan.'
      },
      3: {
        title: 'Pflichtbewusstsein',
        text: 'Hohe Werte: starkes Pflichtgefühl, Zusagen und Regeln werden ernst genommen und eingehalten. Niedrige Werte: Verpflichtungen und Vorschriften werden eher als Einschränkung erlebt und flexibler gehandhabt.'
      },
      4: {
        title: 'Leistungsstreben',
        text: 'Hohe Werte: hohe Ansprüche an sich selbst, ehrgeizige Ziele und großer Einsatz. Niedrige Werte: zufrieden mit soliden Ergebnissen, Arbeit bestimmt nicht das ganze Leben.'
      },
      5: {
        title: 'Selbstdisziplin',
        text: 'Hohe Werte: beginnt Aufgaben ohne Aufschieben und bleibt auch bei Langeweile oder Ablenkung dran. Niedrige Werte: schiebt Unangenehmes eher auf und bricht Vorhaben leichter ab.'
      },
      6: {
        title: 'Besonnenheit',
        text: 'Hohe Werte: wägt Möglichkeiten und Folgen vor dem Handeln sorgfältig ab. Niedrige Werte: entscheidet schnell und aus dem Moment heraus, ohne lange abzuwägen.'
      }
    }
  }
}

// Ersetzt Titel und Texte einer Dimension aus der Bibliothek durch die überarbeiteten Fassungen.
// Werte (score, count, scoreText) bleiben unverändert.
export function applyGermanTexts (domain) {
  const texts = RESULT_TEXTS_DE[domain.domain]
  if (!texts) {
    return domain
  }
  const facets = domain.facets
    ? domain.facets.map(facet => {
      const facetTexts = texts.facets[facet.facet]
      return facetTexts ? Object.assign({}, facet, facetTexts) : facet
    })
    : domain.facets
  return Object.assign({}, domain, {
    title: texts.title,
    shortDescription: texts.shortDescription,
    description: texts.description,
    text: texts.results[domain.scoreText] || domain.text,
    facets
  })
}
