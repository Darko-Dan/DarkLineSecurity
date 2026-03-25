export const locales = ['de', 'en'];

export const navigation = {
  de: {
    brand: 'DarkLine Security',
    links: [
      { href: '/de/leistungen', label: 'Leistungen' },
      { href: '/de/fuer-wen', label: 'Für wen' },
      { href: '/de/ueber', label: 'Über' },
      { href: '/de/faq', label: 'FAQ' },
      { href: '/de/kontakt', label: 'Kontakt' },
    ],
    cta: { href: '/de/kontakt', label: 'Strategiegespräch buchen' },
    switchLabel: 'EN',
    switchHref: '/en',
    legal: [
      { href: '/de/impressum', label: 'Impressum' },
      { href: '/de/datenschutz', label: 'Datenschutz' },
    ],
  },
  en: {
    brand: 'DarkLine Security',
    links: [
      { href: '/en/services', label: 'Services' },
      { href: '/en/who-its-for', label: "Who it's for" },
      { href: '/en/about', label: 'About' },
      { href: '/en/faq', label: 'FAQ' },
      { href: '/en/contact', label: 'Contact' },
    ],
    cta: { href: '/en/contact', label: 'Book a free strategy call' },
    switchLabel: 'DE',
    switchHref: '/de',
    legal: [],
  },
};

const sharedServices = [
  'web-forensics-osint',
  'infosec-opsec',
  'anti-phishing-domain-security',
  'digital-footprint-privacy',
  'real-world-pentesting',
];

export const content = {
  de: {
    locale: 'de',
    meta: {
      title: 'DarkLine Security | Cybersecurity, OSINT & Privacy',
      description:
        'Cybersecurity, OSINT und Privacy-Beratung für Creator, Kanzleien, professionelle Dienstleister und kleine Unternehmen.',
    },
    hero: {
      kicker: 'Cybersecurity, OSINT & Privacy',
      title: 'Digitale Sicherheit für Creator, professionelle Dienstleister und kleine Unternehmen.',
      text:
        'Ich unterstütze sichtbare Marken, sensible Kommunikation und digitale Geschäftsmodelle dabei, sich gegen Phishing, Täuschung, Datenexposition und reale Online-Angriffe zu schützen.',
      primaryCta: { href: '/de/kontakt', label: 'Kostenloses Strategiegespräch buchen' },
      secondaryCta: { href: '/de/leistungen/anti-phishing-domain-security', label: 'Security-Check anfragen' },
    },
    trust: [
      'Angreifer-Perspektive statt Standard-Checklisten',
      'Klare Empfehlungen statt technischer Überforderung',
      'Diskret, praxisnah und verständlich',
      'Für sichtbare Marken und sensible Kommunikation',
    ],
    audiencesHeading: 'Für wen diese Leistungen besonders relevant sind',
    audiencesIntro:
      'Meine Arbeit richtet sich an Personen und Organisationen, die digital sichtbar sind, vertrauliche Kommunikation absichern müssen oder ihre reale Angriffsfläche gezielt reduzieren wollen.',
    audiences: [
      {
        slug: 'creator-personal-brands',
        title: 'Creator & Personal Brands',
        text: 'Für Creator, öffentliche Personen und sichtbare Einzelmarken, die sich vor Fake-Accounts, Identitätsmissbrauch, Datenexposition und Reputationsrisiken schützen möchten.',
      },
      {
        slug: 'kanzleien-beratungen',
        title: 'Kanzleien & Beratungen',
        text: 'Für professionelle Dienstleister mit sensibler Kommunikation, vertraulichen Informationen und erhöhtem Phishing- oder Täuschungsrisiko.',
      },
      {
        slug: 'kleine-online-unternehmen-agenturen',
        title: 'Kleine Online-Unternehmen & Agenturen',
        text: 'Für digitale Teams, die Domains, Websysteme, Login-Prozesse und Kommunikationswege besser absichern möchten.',
      },
    ],
    servicesHeading: 'Leistungen',
    servicesIntro: 'Praxisnahe Security-Leistungen für digitale Sichtbarkeit, sensible Kommunikation und reale Angriffsflächen.',
    services: {
      'web-forensics-osint': {
        title: 'Web Forensics & OSINT Investigation',
        excerpt: 'Analyse digitaler Spuren, Fake-Profile, Täuschungsmuster und öffentlich sichtbarer Risikofaktoren.',
      },
      'infosec-opsec': {
        title: 'InfoSec & OpSec Beratung',
        excerpt: 'Sicherheitslücken in Prozessen, Kommunikation und Routinen erkennen und mit klaren Maßnahmen reduzieren.',
      },
      'anti-phishing-domain-security': {
        title: 'Anti-Phishing & Domain Security',
        excerpt: 'Risiken rund um Phishing, Domain-Spoofing und E-Mail-Missbrauch identifizieren und wirksam absichern.',
      },
      'digital-footprint-privacy': {
        title: 'Digital Footprint Removal & Privacy',
        excerpt: 'Öffentliche Angriffsfläche reduzieren und personenbezogene oder geschäftsrelevante Daten besser kontrollieren.',
      },
      'real-world-pentesting': {
        title: 'Real-World PenTesting',
        excerpt: 'Praxisnahe Tests realistischer Angriffswege mit priorisierten Findings und verständlichen Empfehlungen.',
      },
    },
    risksHeading: 'Typische Risiken, bevor sie zum Problem werden',
    risksIntro: 'Viele digitale Risiken bleiben lange unsichtbar — bis sie echten finanziellen, operativen oder reputationsbezogenen Schaden verursachen.',
    risks: [
      'Fake-Accounts oder missbrauchte Identitäten',
      'Phishing über E-Mail, Domains oder Login-Seiten',
      'Öffentlich auffindbare persönliche oder geschäftliche Daten',
      'Unsichere Kommunikations- und Arbeitsroutinen',
      'Webanwendungen oder Systeme mit unnötiger Angriffsfläche',
    ],
    processHeading: 'So läuft die Zusammenarbeit ab',
    process: [
      { title: 'Erstgespräch', text: 'Wir klären Ihre Situation, identifizieren Risiken und definieren ein realistisches Ziel für die Zusammenarbeit.' },
      { title: 'Scope & Prioritäten', text: 'Wir legen fest, welche Systeme, Prozesse, Kommunikationswege oder digitalen Spuren betrachtet werden sollen.' },
      { title: 'Analyse / Audit / Test', text: 'Je nach Leistung erfolgt eine strukturierte Untersuchung, Bewertung oder technische Prüfung.' },
      { title: 'Ergebnisse & Priorisierung', text: 'Sie erhalten klare Findings, eine nachvollziehbare Risikoeinschätzung und konkrete Handlungsempfehlungen.' },
      { title: 'Follow-up', text: 'Auf Wunsch unterstütze ich bei Rückfragen, Priorisierung und den nächsten sinnvollen Schritten.' },
    ],
    differentiatorsHeading: 'Warum mit mir arbeiten?',
    differentiators: [
      { title: 'Angreifer-Perspektive', text: 'Risiken werden nicht nur theoretisch, sondern aus realistischen Missbrauchs- und Angriffsszenarien heraus bewertet.' },
      { title: 'Verständliche Ergebnisse', text: 'Sie erhalten keine unnötig komplizierten Reports, sondern klare Prioritäten und umsetzbare Empfehlungen.' },
      { title: 'Praxisnah statt Buzzword-lastig', text: 'Im Fokus stehen reale Risiken in Kommunikation, Sichtbarkeit, Prozessen und öffentlich erreichbaren Systemen.' },
      { title: 'Diskret und vertrauenswürdig', text: 'Besonders wichtig bei sensiblen Fällen, personenbezogenen Daten und reputationskritischen Situationen.' },
    ],
    faqTeaserHeading: 'Häufige Fragen',
    faqs: [
      {
        question: 'Für wen sind diese Leistungen geeignet?',
        answer: 'Für Creator, Selbstständige, Kanzleien, Beratungen, Agenturen und kleine Unternehmen mit digitaler Sichtbarkeit oder sensibler Kommunikation.',
      },
      {
        question: 'Arbeiten Sie auch mit kleinen Teams oder Einzelpersonen?',
        answer: 'Ja. Die Leistungen sind bewusst so aufgebaut, dass sie auch für kleinere Strukturen sinnvoll und umsetzbar bleiben.',
      },
      {
        question: 'Ist das nur für Unternehmen oder auch für Personal Brands?',
        answer: 'Beides. Besonders relevant ist das Angebot für sichtbare Einzelpersonen, digitale Marken und kleine Teams.',
      },
    ],
    closing: {
      title: 'Lassen Sie uns Ihre digitale Angriffsfläche gemeinsam bewerten.',
      text: 'Ob Phishing-Risiken, Identitätsmissbrauch, Datenexposition oder technische Schwachstellen — im kostenlosen Strategiegespräch klären wir, was für Ihre Situation der sinnvollste nächste Schritt ist.',
      primaryCta: { href: '/de/kontakt', label: 'Kostenloses Strategiegespräch buchen' },
      secondaryCta: { href: '/de/kontakt', label: 'Security-Check anfragen' },
    },
    serviceIndex: {
      title: 'Leistungen für digitale Sicherheit, Sichtbarkeit und reale Online-Risiken',
      text: 'Ich unterstütze Creator, professionelle Dienstleister und kleine Unternehmen mit praxisnaher Beratung, OSINT-gestützter Analyse und realitätsnahen Security-Prüfungen.',
      ctaTitle: 'Nicht sicher, welche Leistung passt?',
      ctaText: 'Im kostenlosen Strategiegespräch klären wir gemeinsam, welche Risiken für Ihre Situation relevant sind und welche Form der Unterstützung den größten Mehrwert bietet.',
    },
    audienceIndex: {
      title: 'Für wen diese Leistungen gemacht sind',
      text: 'Jede Zielgruppe bringt eigene Risiken mit: digitale Sichtbarkeit, vertrauliche Kommunikation, kleine Teams oder öffentlich erreichbare Systeme. Die Leistungsarchitektur ist so aufgebaut, dass sie diese Unterschiede gezielt abdeckt.',
    },
    pageLabels: {
      services: 'Leistungen',
      audiences: 'Für wen',
      about: 'Über',
      faq: 'FAQ',
      contact: 'Kontakt',
      details: 'Mehr erfahren',
    },
    about: {
      title: 'Über DarkLine Security',
      text: 'DarkLine Security verbindet Cybersecurity, OSINT und Privacy-Beratung für Personen und Organisationen, die digitale Sichtbarkeit und sensible Kommunikation professionell absichern wollen. Im Mittelpunkt stehen reale Angriffswege, glaubwürdige Risikoanalysen und klare Handlungsempfehlungen statt generischer Sicherheitsfloskeln.',
    },
    contact: {
      title: 'Kontakt',
      text: 'Im kostenlosen Strategiegespräch klären wir Ihre Ausgangslage, priorisieren Risiken und besprechen, welche Form der Unterstützung den größten Mehrwert schafft.',
      points: ['Antwort in der Regel innerhalb von 1–2 Werktagen', 'Diskreter Erstkontakt möglich', 'Deutsch und Englisch verfügbar'],
      primaryLabel: 'Kostenloses Strategiegespräch buchen',
      secondaryLabel: 'Security-Check anfragen',
    },
    faqPageIntro: 'Hier finden Sie Antworten auf häufige Fragen rund um Zusammenarbeit, Zielgruppen und Leistungsumfang.',
    legal: {
      impressum: {
        title: 'Impressum',
        body: 'Bitte ergänzen Sie hier Ihre rechtlich erforderlichen Angaben zu Anbieter, Anschrift, Kontakt und Verantwortlichkeit.',
      },
      datenschutz: {
        title: 'Datenschutz',
        body: 'Bitte ergänzen Sie hier Ihre Datenschutzhinweise, insbesondere zu Kontaktaufnahme, Hosting, Cookies und eingesetzten Drittanbietern.',
      },
    },
  },
  en: {
    locale: 'en',
    meta: {
      title: 'DarkLine Security | Cybersecurity, OSINT & Privacy',
      description:
        'Cybersecurity, OSINT and privacy advisory for creators, professional services and small businesses.',
    },
    hero: {
      kicker: 'Cybersecurity, OSINT & Privacy',
      title: 'Digital security for creators, professional services and small businesses.',
      text:
        'I help visible brands, sensitive communications and digital businesses protect themselves against phishing, impersonation, data exposure and real-world online threats.',
      primaryCta: { href: '/en/contact', label: 'Book a free strategy call' },
      secondaryCta: { href: '/en/services/anti-phishing-domain-security', label: 'Request a security check' },
    },
    trust: [
      'Adversary perspective over generic checklists',
      'Clear recommendations instead of technical overload',
      'Discreet, practical and understandable',
      'For visible brands and sensitive communications',
    ],
    audiencesHeading: 'Who these services are designed for',
    audiencesIntro:
      'My work is designed for people and organisations that are digitally visible, rely on confidential communication or want to reduce their real attack surface in a practical way.',
    audiences: [
      {
        slug: 'creators-personal-brands',
        title: 'Creators & Personal Brands',
        text: 'For creators, public-facing individuals and personal brands that want to reduce impersonation risk, fake accounts, data exposure and reputational threats.',
      },
      {
        slug: 'law-firms-professional-services',
        title: 'Law Firms & Professional Services',
        text: 'For firms and advisory businesses handling confidential communication, sensitive information and elevated phishing risk.',
      },
      {
        slug: 'small-online-businesses-agencies',
        title: 'Small Online Businesses & Agencies',
        text: 'For digital teams that want to improve the security of domains, web systems, login processes and communication workflows.',
      },
    ],
    servicesHeading: 'Services',
    servicesIntro: 'Practical security services for digital visibility, sensitive communication and real online attack surfaces.',
    services: {
      'web-forensics-osint': {
        title: 'Web Forensics & OSINT Investigation',
        excerpt: 'Analysis of digital traces, fake profiles, deception patterns and publicly visible risk indicators.',
      },
      'infosec-opsec': {
        title: 'InfoSec & OpSec Advisory',
        excerpt: 'Identify weaknesses in processes, communication and routines — and reduce them with clear recommendations.',
      },
      'anti-phishing-domain-security': {
        title: 'Anti-Phishing & Domain Security',
        excerpt: 'Identify and reduce phishing, domain spoofing and email abuse risks before they damage trust.',
      },
      'digital-footprint-privacy': {
        title: 'Digital Footprint Removal & Privacy',
        excerpt: 'Reduce public exposure and improve control over personal or business-relevant information.',
      },
      'real-world-pentesting': {
        title: 'Real-World PenTesting',
        excerpt: 'Practical testing of realistic attack paths with prioritised findings and clear remediation guidance.',
      },
    },
    risksHeading: 'Common risks before they become serious problems',
    risksIntro: 'Many digital risks remain unnoticed until they lead to financial, operational or reputational damage.',
    risks: [
      'Fake accounts or impersonation attempts',
      'Phishing through email, domains or login pages',
      'Publicly exposed personal or business information',
      'Insecure communication and workflow habits',
      'Web applications or systems with unnecessary exposure',
    ],
    processHeading: 'How the process works',
    process: [
      { title: 'Initial strategy call', text: 'We clarify your situation, identify relevant risks and define a realistic objective.' },
      { title: 'Scope & priorities', text: 'We define which systems, workflows, communications or digital traces should be reviewed.' },
      { title: 'Analysis / audit / testing', text: 'Depending on the service, I conduct a structured investigation, review or technical assessment.' },
      { title: 'Findings & prioritisation', text: 'You receive clear findings, a practical risk assessment and concrete next-step recommendations.' },
      { title: 'Follow-up', text: 'If needed, I support implementation planning, clarification and follow-up actions.' },
    ],
    differentiatorsHeading: 'Why work with me?',
    differentiators: [
      { title: 'Adversary perspective', text: 'Risks are assessed through realistic misuse and attack scenarios — not just theoretical checklists.' },
      { title: 'Clear outcomes', text: 'You receive prioritised findings and practical recommendations rather than technical noise.' },
      { title: 'Practical over buzzword-heavy', text: 'The focus is on real risks across visibility, communication, workflows and exposed systems.' },
      { title: 'Discreet and trustworthy', text: 'Especially important for sensitive situations, exposed personal data and reputational concerns.' },
    ],
    faqTeaserHeading: 'Frequently asked questions',
    faqs: [
      {
        question: 'Who are these services for?',
        answer: 'They are designed for creators, independent professionals, law firms, advisory businesses, agencies and small companies with digital exposure or sensitive communication needs.',
      },
      {
        question: 'Do you also work with individuals and small teams?',
        answer: 'Yes. The services are intentionally designed to remain practical and useful for smaller structures.',
      },
      {
        question: 'Is this only for companies, or also for personal brands?',
        answer: 'Both. The offer is especially relevant for visible individuals, digital brands and small teams.',
      },
    ],
    closing: {
      title: 'Let’s assess your digital exposure together.',
      text: 'Whether you are dealing with phishing risks, impersonation, data exposure or technical weaknesses, a free strategy call helps clarify the most effective next step.',
      primaryCta: { href: '/en/contact', label: 'Book a free strategy call' },
      secondaryCta: { href: '/en/contact', label: 'Request a security check' },
    },
    serviceIndex: {
      title: 'Services for digital security, visibility and real online risk',
      text: 'I support creators, professional services and small businesses with practical advisory work, OSINT-based analysis and realistic security assessments.',
      ctaTitle: 'Not sure which service fits your situation?',
      ctaText: 'A free strategy call helps identify the most relevant risks in your environment and the form of support that will create the most value.',
    },
    audienceIndex: {
      title: 'Who these services are built for',
      text: 'Different groups face different realities: public visibility, confidential communication, small teams or internet-exposed systems. The site structure reflects those differences so visitors can quickly find the right entry point.',
    },
    pageLabels: {
      services: 'Services',
      audiences: "Who it's for",
      about: 'About',
      faq: 'FAQ',
      contact: 'Contact',
      details: 'Learn more',
    },
    about: {
      title: 'About DarkLine Security',
      text: 'DarkLine Security combines cybersecurity, OSINT and privacy advisory for people and organisations that need to protect digital visibility and sensitive communication professionally. The focus is on real attack paths, credible risk analysis and clear next-step recommendations rather than generic security language.',
    },
    contact: {
      title: 'Contact',
      text: 'A free strategy call helps clarify your current situation, prioritise risks and determine which form of support will create the most value.',
      points: ['Usually a reply within 1–2 business days', 'Discreet first contact possible', 'Available in German and English'],
      primaryLabel: 'Book a free strategy call',
      secondaryLabel: 'Request a security check',
    },
    faqPageIntro: 'Answers to common questions about collaboration, target groups and service scope.',
  },
};

export const serviceDetails = {
  de: {
    'web-forensics-osint': {
      title: 'Web Forensics & OSINT Investigation',
      intro:
        'Forensische Analyse digitaler Spuren, Fake-Profile, Täuschungsmuster und öffentlich sichtbarer Hinweise auf Identitätsmissbrauch, Nachahmung oder koordinierte Manipulation.',
      cta: 'Anfrage stellen',
      sectionTitle: 'Was analysiert wird',
      bullets: [
        'Öffentlich zugängliche digitale Spuren',
        'Fake-Accounts, Nachahmungen und verdächtige Online-Profile',
        'Zusammenhänge zwischen Domains, Plattformen, Metadaten und sichtbaren Verhaltensmustern',
        'Hinweise auf koordinierte Täuschung oder Manipulation',
        'Sichtbare Signale, die für Reputations-, Sicherheits- oder Vertrauensrisiken relevant sind',
      ],
      useCasesTitle: 'Wann diese Leistung besonders sinnvoll ist',
      useCases: [
        'Es existieren verdächtige Profile oder Fake-Accounts, die Ihrer Marke oder Person ähneln.',
        'Sie möchten öffentlich sichtbare Hinweise auf Missbrauch oder Täuschung systematisch einordnen.',
        'Es gibt Online-Aktivitäten, die reputationskritisch oder sicherheitsrelevant wirken.',
        'Sie benötigen eine strukturierte Voranalyse, bevor weitere Schritte erfolgen.',
      ],
      audienceTitle: 'Besonders relevant für',
      audience: ['Creator und Personal Brands', 'Unternehmen mit verdächtigen Nachahmungen oder Fake-Präsenzen', 'Kanzleien, Beratungen oder exponierte Ansprechpartner', 'Fälle mit Reputationsrisiko, Täuschungsverdacht oder digitaler Unsicherheit'],
      deliverablesTitle: 'Was Sie am Ende erhalten',
      deliverables: [
        'Strukturierte Einordnung der öffentlich sichtbaren Hinweise',
        'Dokumentation relevanter Beobachtungen und Muster',
        'Bewertung möglicher Risiken und Auffälligkeiten',
        'Klare Einschätzung, welche nächsten Schritte sinnvoll sein könnten',
      ],
      riskSignals: [
        'Mehrere neue Profile oder Kanäle imitieren Marke, Person oder Kommunikationsstil.',
        'Widersprüchliche öffentliche Angaben zu Domain-Inhabern, Kontaktwegen oder Veröffentlichungszeitpunkten.',
        'Gleichartige Narrative tauchen zeitgleich über verschiedene Plattformen und Accounts auf.',
        'Dritte melden verdächtige Nachrichten, die Ihrer Marke zugeordnet werden.',
      ],
      process: ['Erstgespräch und Einordnung des Falls', 'Scope und Untersuchungsziel definieren', 'Analyse öffentlich zugänglicher Spuren und Muster', 'Strukturierte Zusammenfassung der Ergebnisse', 'Besprechung möglicher nächster Schritte'],
      closingTitle: 'Lassen Sie verdächtige digitale Spuren strukturiert einordnen.',
      closingText: 'Im Erstgespräch klären wir, welche öffentlich sichtbaren Hinweise relevant sind und wie eine sinnvolle Untersuchung aussehen kann.',
      faq: [
        {
          question: 'Ist das eine technische Forensik wie bei einem gehackten Server?',
          answer:
            'Der Fokus dieser Leistung liegt auf öffentlich zugänglichen Spuren (OSINT/Web Forensics), nicht auf tiefen Host- oder Speicherforensik-Analysen.',
        },
        {
          question: 'Arbeiten Sie auch mit Kanzleien oder sensitiven Fällen?',
          answer:
            'Ja. Gerade bei reputationskritischen Sachverhalten mit sensibler Kommunikation ist eine strukturierte, diskrete Auswertung sinnvoll.',
        },
      ],
    },
    'infosec-opsec': {
      title: 'InfoSec & OpSec Beratung',
      intro: 'Analyse typischer Sicherheitsfehler in Kommunikation, Prozessen, Routinen und digitaler Sichtbarkeit — mit Fokus auf realistische Angreifer-Perspektiven und umsetzbare Verbesserungen.',
      cta: 'Strategiegespräch buchen',
      sectionTitle: 'Was betrachtet wird',
      bullets: ['Kommunikationswege und Freigabeprozesse', 'Sichtbare operative Muster und unnötige Exposition', 'Rollen, Routinen und Sicherheitsannahmen im Alltag', 'Praktische Verbesserungen für sichere Informations- und Kommunikationspraktiken'],
      useCasesTitle: 'Wann diese Leistung besonders sinnvoll ist',
      useCases: ['Sie wollen sicherheitskritische Routinen identifizieren, bevor sie ausgenutzt werden.', 'Sie arbeiten mit sensibler Kommunikation oder vertraulichen Informationen.', 'Sie möchten Angreifer-Denken in Prozesse und Entscheidungen integrieren.', 'Sie benötigen pragmatische Handlungsempfehlungen statt komplexer Compliance-Projekte.'],
      audienceTitle: 'Besonders relevant für',
      audience: ['Kanzleien und Beratungen', 'Kleine Teams und Founder', 'Agenturen mit sensiblen Kundenprojekten', 'Sichtbare Einzelpersonen mit erhöhtem Expositionsrisiko'],
      deliverablesTitle: 'Was Sie am Ende erhalten',
      deliverables: ['Übersicht zentraler operativer Risiken', 'Konkret priorisierte Verbesserungsmaßnahmen', 'Empfehlungen für sicherere Kommunikation und Routinen', 'Orientierung für die nächsten sinnvollen Schritte'],
      process: ['Erstgespräch und Scope', 'Review von Prozessen, Routinen und Kommunikationsmustern', 'Bewertung aus Angreifer-Perspektive', 'Priorisierung von Schwachstellen und Empfehlungen', 'Abschlussgespräch mit nächsten Schritten'],
      closingTitle: 'Stärken Sie operative Sicherheit, bevor kleine Fehler teuer werden.',
      closingText: 'Im Strategiegespräch besprechen wir, welche operativen Risiken in Ihrer Situation am relevantesten sind.',
    },
    'anti-phishing-domain-security': {
      title: 'Anti-Phishing & Domain Security',
      intro: 'Schutz vor Phishing, Domain-Spoofing, E-Mail-Missbrauch und täuschungsbasierten Angriffen auf Ihre Marke, Kommunikation und digitalen Berührungspunkte.',
      cta: 'Security-Check anfragen',
      sectionTitle: 'Was geprüft wird',
      bullets: ['Mögliche Risiken rund um Domain-Spoofing und Lookalike-Domains', 'Typische Schwachstellen in E-Mail- und Domain-Schutzmechanismen', 'Angriffsrelevante Schwächen in Login- oder Kommunikationsprozessen', 'Sichtbare Vertrauensbrüche in digitalen Berührungspunkten', 'Organisatorische und technische Schwächen, die Phishing begünstigen'],
      useCasesTitle: 'Wann diese Leistung besonders sinnvoll ist',
      useCases: ['Sie möchten Ihre Marke besser gegen Phishing und Nachahmung schützen.', 'Sie nutzen geschäftskritische E-Mail-Kommunikation mit Kunden, Mandanten oder Partnern.', 'Sie wollen Ihre Domain- und Mail-Sicherheit aus Angreifer-Perspektive bewerten lassen.', 'Sie hatten bereits verdächtige Vorfälle oder möchten präventiv Risiken reduzieren.'],
      audienceTitle: 'Besonders relevant für',
      audience: ['Creator und Personal Brands mit eigener Domain', 'Kanzleien und Beratungen mit sensibler Kommunikation', 'Kleine Unternehmen mit reputationskritischer E-Mail-Kommunikation', 'Agenturen und digitale Teams mit Kundenzugängen oder Login-Prozessen'],
      deliverablesTitle: 'Was Sie am Ende erhalten',
      deliverables: ['Strukturierte Einschätzung relevanter Phishing- und Domain-Risiken', 'Identifizierte Schwachstellen mit nachvollziehbarer Priorisierung', 'Konkrete Empfehlungen zur Risikoreduktion', 'Klare Orientierung, welche Maßnahmen zuerst sinnvoll sind'],
      riskSignals: [
        'Kunden oder Partner berichten von ungewöhnlichen E-Mails in Ihrem Namen.',
        'Es existieren Domains, die Ihrer Hauptdomain stark ähneln (Lookalikes).',
        'Login- oder Formularseiten schaffen Unsicherheit über Echtheit und Vertrauen.',
        'Mail-Schutzmechanismen sind uneinheitlich oder nicht durchgängig konfiguriert.',
      ],
      process: ['Erstgespräch und Zielklärung', 'Scope der Prüfung definieren', 'Analyse relevanter Konfigurationen, Prozesse und Angriffsflächen', 'Zusammenfassung der Risiken und Prioritäten', 'Ergebnisgespräch mit Empfehlungen'],
      closingTitle: 'Reduzieren Sie Ihr Phishing- und Domain-Risiko frühzeitig.',
      closingText: 'Im Strategiegespräch klären wir, wie Ihre aktuelle Angriffsfläche aussieht und welche Maßnahmen für Ihre Situation sinnvoll sind.',
      faq: [
        {
          question: 'Ist die Leistung auch ohne internes IT-Team sinnvoll?',
          answer:
            'Ja. Die Ergebnisse werden so aufbereitet, dass auch kleine Teams ohne Security-Abteilung konkrete Prioritäten ableiten können.',
        },
        {
          question: 'Hilft das auch bei Kanzleien und Beratungen?',
          answer:
            'Gerade dort ist das Risiko hoch, weil E-Mail-Vertrauen und sensible Kommunikation geschäftskritisch sind.',
        },
      ],
    },
    'digital-footprint-privacy': {
      title: 'Digital Footprint Removal & Privacy',
      intro: 'Öffentlich sichtbare personenbezogene und geschäftsrelevante Daten identifizieren, reduzieren und mit pragmatischen Privacy-Maßnahmen besser kontrollieren.',
      cta: 'Anfrage stellen',
      sectionTitle: 'Was betrachtet wird',
      bullets: ['Öffentlich auffindbare personenbezogene Daten', 'People-Search- und Datenbroker-Einträge', 'Alte Accounts, Leaks und historische Spuren', 'Pragmatische Maßnahmen zur Reduktion zukünftiger Exposition'],
      useCasesTitle: 'Wann diese Leistung besonders sinnvoll ist',
      useCases: ['Sie möchten Ihre persönliche Angriffsfläche reduzieren.', 'Sie sind öffentlich sichtbar oder leicht recherchierbar.', 'Sie möchten strukturierte Opt-Outs und Privacy-Hardening umsetzen.', 'Sie wollen Risiko durch unnötige Datenexposition minimieren.'],
      audienceTitle: 'Besonders relevant für',
      audience: ['Creator und öffentliche Personen', 'Founder und exponierte Ansprechpartner', 'Berater, Anwälte und andere Professional Services', 'Personen mit erhöhter Online-Sichtbarkeit'],
      deliverablesTitle: 'Was Sie am Ende erhalten',
      deliverables: ['Übersicht sichtbarer personenbezogener Daten', 'Empfehlungen zu Opt-Out und Reduktionsmaßnahmen', 'Priorisierte Privacy-Hardening-Schritte', 'Praktische Orientierung für den nachhaltigen Umgang mit digitaler Exposition'],
      process: ['Erstgespräch', 'Scope und relevante Quellen definieren', 'Recherche und Priorisierung', 'Empfehlungen und Umsetzungshinweise', 'Abschlussgespräch'],
      closingTitle: 'Reduzieren Sie sichtbare Daten, bevor sie zum Risiko werden.',
      closingText: 'Im Strategiegespräch klären wir, welche öffentlich sichtbaren Spuren relevant sind und wie sie sich gezielt reduzieren lassen.',
    },
    'real-world-pentesting': {
      title: 'Real-World PenTesting',
      intro: 'Praxisnahe Penetrationstests mit Fokus auf realistische Angriffswege, öffentlich erreichbare Systeme und verständlich priorisierte Findings.',
      cta: 'Strategiegespräch buchen',
      sectionTitle: 'Was betrachtet wird',
      bullets: ['Webanwendungen und öffentlich erreichbare Systeme', 'Typische Angriffsvektoren und Fehlkonfigurationen', 'Reconnaissance-gestützte Priorisierung realer Risiken', 'Klare Maßnahmenempfehlungen mit Fokus auf Wirkung'],
      useCasesTitle: 'Wann diese Leistung besonders sinnvoll ist',
      useCases: ['Sie möchten Webanwendungen oder Systeme realistisch prüfen lassen.', 'Sie wollen priorisierte Findings statt reiner Tool-Ausgaben.', 'Sie benötigen eine klare Einschätzung der relevantesten Angriffswege.', 'Sie möchten vor Launch oder Wachstum die Angriffsfläche bewerten.'],
      audienceTitle: 'Besonders relevant für',
      audience: ['Kleine Online-Unternehmen', 'Agenturen mit Kundenportalen', 'Startups und SaaS-Teams', 'Organisationen mit öffentlich erreichbaren Systemen'],
      deliverablesTitle: 'Was Sie am Ende erhalten',
      deliverables: ['Priorisierte Findings', 'Bewertung realistischer Angriffswege', 'Konkrete Behebungsmaßnahmen', 'Verständlichen Ergebnisbericht'],
      process: ['Kickoff und Scope', 'Reconnaissance und Testplanung', 'Durchführung und Validierung', 'Priorisierung der Findings', 'Abschlussgespräch'],
      closingTitle: 'Prüfen Sie reale Angriffswege, bevor es andere tun.',
      closingText: 'Im Erstgespräch besprechen wir, welche Systeme im Scope liegen und welches Prüfniveau sinnvoll ist.',
    },
  },
  en: {
    'web-forensics-osint': {
      title: 'Web Forensics & OSINT Investigation',
      intro: 'Forensic analysis of digital traces, fake profiles, deception patterns and publicly visible indicators of impersonation, misuse or coordinated manipulation.',
      cta: 'Send an inquiry',
      sectionTitle: 'What is analysed',
      bullets: ['Publicly accessible digital traces', 'Fake accounts, impersonation attempts and suspicious profiles', 'Links between domains, platforms, metadata and visible behavioural patterns', 'Indicators of coordinated deception or manipulation', 'Visible signals relevant to reputational, security or trust-related risk'],
      useCasesTitle: 'When this service is especially useful',
      useCases: ['There are suspicious profiles or fake accounts resembling your brand or identity.', 'You want a structured assessment of publicly visible signs of misuse or deception.', 'You are dealing with online activity that appears reputationally or security-relevant.', 'You need an initial structured review before deciding on next steps.'],
      audienceTitle: 'Especially relevant for',
      audience: ['Creators and personal brands', 'Organisations facing suspicious impersonation or fake presences', 'Law firms, advisory businesses and exposed points of contact', 'Cases involving reputational risk, deception concerns or digital uncertainty'],
      deliverablesTitle: 'What you receive',
      deliverables: ['A structured interpretation of publicly visible indicators', 'Documentation of relevant observations and patterns', 'Assessment of potential risks and anomalies', 'Clear guidance on what next steps may make sense'],
      riskSignals: [
        'Multiple new profiles mimic your brand, identity or communication style.',
        'Public domain/contact data appears inconsistent across sources.',
        'Similar narratives spread at the same time across different accounts and platforms.',
        'Third parties report suspicious messages attributed to your brand.',
      ],
      process: ['Initial call and case clarification', 'Define scope and investigation objective', 'Analyse open digital traces and patterns', 'Provide a structured summary of findings', 'Discuss practical next steps'],
      closingTitle: 'Get suspicious digital traces assessed in a structured way.',
      closingText: 'A strategy call helps identify which publicly visible indicators matter and what a meaningful investigation could look like.',
      faq: [
        {
          question: 'Is this the same as deep host/device forensics?',
          answer:
            'No. This service focuses on open-source and web-forensic analysis of publicly available traces, accounts and indicators.',
        },
        {
          question: 'Can this support sensitive reputational incidents?',
          answer:
            'Yes. It is especially useful when public impersonation, deception or reputation risk needs structured clarification.',
        },
      ],
    },
    'infosec-opsec': {
      title: 'InfoSec & OpSec Advisory',
      intro: 'Assessment of common security weaknesses across communication, workflows, routines and digital exposure — with a realistic adversary perspective and practical recommendations.',
      cta: 'Book a strategy call',
      sectionTitle: 'What is reviewed',
      bullets: ['Communication channels and approval processes', 'Visible operational patterns and unnecessary exposure', 'Roles, routines and security assumptions in everyday work', 'Practical improvements for safer information and communication practices'],
      useCasesTitle: 'When this service is especially useful',
      useCases: ['You want to identify risky routines before they are exploited.', 'You work with sensitive communication or confidential information.', 'You want to integrate adversary thinking into processes and decisions.', 'You need pragmatic recommendations rather than large compliance projects.'],
      audienceTitle: 'Especially relevant for',
      audience: ['Law firms and advisory businesses', 'Small teams and founders', 'Agencies handling sensitive client work', 'Visible individuals with elevated exposure risk'],
      deliverablesTitle: 'What you receive',
      deliverables: ['Overview of key operational risks', 'Clearly prioritised improvement measures', 'Recommendations for safer communication and routines', 'Guidance on the most useful next steps'],
      process: ['Initial strategy call and scoping', 'Review of workflows, routines and communication patterns', 'Assessment from an adversary perspective', 'Prioritisation of weaknesses and recommendations', 'Closing review and next steps'],
      closingTitle: 'Strengthen operational security before small mistakes become expensive.',
      closingText: 'A strategy call helps identify the operational risks that matter most in your environment.',
    },
    'anti-phishing-domain-security': {
      title: 'Anti-Phishing & Domain Security',
      intro: 'Protect your brand, communication channels and digital touchpoints against phishing, domain spoofing, email abuse and deception-based attacks.',
      cta: 'Request a security check',
      sectionTitle: 'What is assessed',
      bullets: ['Risks related to domain spoofing and lookalike domains', 'Common weaknesses in mail and domain protection mechanisms', 'Attack-relevant weaknesses in login or communication processes', 'Visible trust gaps across digital touchpoints', 'Organisational and technical weaknesses that make phishing easier'],
      useCasesTitle: 'When this service is especially useful',
      useCases: ['You want to protect your brand more effectively against phishing and impersonation.', 'You rely on business-critical email communication with clients, customers or partners.', 'You want an adversary-style assessment of your domain and mail security posture.', 'You have experienced suspicious incidents or want to reduce risks proactively.'],
      audienceTitle: 'Especially relevant for',
      audience: ['Creators and personal brands with their own domain', 'Law firms and advisory businesses handling sensitive communication', 'Small businesses with reputation-critical email communication', 'Agencies and digital teams with client access or login workflows'],
      deliverablesTitle: 'What you receive',
      deliverables: ['A structured assessment of relevant phishing and domain risks', 'Identified weaknesses with practical prioritisation', 'Concrete recommendations for risk reduction', 'Clear guidance on which steps matter first'],
      riskSignals: [
        'Customers or partners report unusual emails in your name.',
        'Lookalike domains exist that are close to your primary brand domain.',
        'Login or form flows create uncertainty around authenticity and trust.',
        'Mail protection controls are inconsistent or only partially configured.',
      ],
      process: ['Initial strategy call and goal clarification', 'Scoping the review', 'Analysis of relevant configurations, workflows and attack surfaces', 'Summary of risks and priorities', 'Review call with recommendations'],
      closingTitle: 'Reduce phishing and domain risk before it becomes costly.',
      closingText: 'A strategy call helps clarify your current exposure and identify the most effective next steps for your environment.',
      faq: [
        {
          question: 'Is this useful without an internal IT/security team?',
          answer:
            'Yes. Findings are prioritised in plain language so small teams can act quickly without heavy internal security structures.',
        },
        {
          question: 'Does this apply to law firms and advisory businesses?',
          answer:
            'Absolutely. High email reliance and trust-sensitive communication make these sectors frequent phishing targets.',
        },
      ],
    },
    'digital-footprint-privacy': {
      title: 'Digital Footprint Removal & Privacy',
      intro: 'Identify, reduce and better control publicly visible personal and business-relevant information with pragmatic privacy measures.',
      cta: 'Send an inquiry',
      sectionTitle: 'What is reviewed',
      bullets: ['Publicly discoverable personal information', 'People-search and data broker listings', 'Old accounts, leaks and historical traces', 'Practical measures to reduce future exposure'],
      useCasesTitle: 'When this service is especially useful',
      useCases: ['You want to reduce your personal attack surface.', 'You are publicly visible or easily researchable.', 'You want structured opt-out and privacy hardening steps.', 'You want to reduce risk caused by unnecessary exposure.'],
      audienceTitle: 'Especially relevant for',
      audience: ['Creators and public-facing individuals', 'Founders and exposed points of contact', 'Consultants, lawyers and other professional services', 'People with elevated online visibility'],
      deliverablesTitle: 'What you receive',
      deliverables: ['Overview of visible personal information', 'Recommendations for opt-out and reduction measures', 'Prioritised privacy hardening actions', 'Practical guidance for long-term exposure reduction'],
      process: ['Initial strategy call', 'Define scope and relevant sources', 'Research and prioritisation', 'Recommendations and implementation guidance', 'Closing review'],
      closingTitle: 'Reduce visible data before it turns into risk.',
      closingText: 'A strategy call helps identify which public traces matter and how they can be reduced systematically.',
    },
    'real-world-pentesting': {
      title: 'Real-World PenTesting',
      intro: 'Practical penetration testing focused on realistic attack paths, internet-exposed systems and clearly prioritised findings.',
      cta: 'Book a strategy call',
      sectionTitle: 'What is reviewed',
      bullets: ['Web applications and internet-exposed systems', 'Typical attack vectors and misconfigurations', 'Reconnaissance-guided prioritisation of real risks', 'Clear remediation guidance focused on impact'],
      useCasesTitle: 'When this service is especially useful',
      useCases: ['You want a realistic review of web applications or exposed systems.', 'You need prioritised findings rather than raw tool output.', 'You want a clear view of the most relevant attack paths.', 'You want to assess exposure before launch or growth.'],
      audienceTitle: 'Especially relevant for',
      audience: ['Small online businesses', 'Agencies with client portals', 'Startups and SaaS teams', 'Organisations with internet-exposed systems'],
      deliverablesTitle: 'What you receive',
      deliverables: ['Prioritised findings', 'Assessment of realistic attack paths', 'Concrete remediation guidance', 'Clear and readable report'],
      process: ['Kickoff and scoping', 'Reconnaissance and test planning', 'Execution and validation', 'Prioritisation of findings', 'Closing review'],
      closingTitle: 'Assess real attack paths before someone else does.',
      closingText: 'The initial call clarifies which systems are in scope and what level of testing makes sense.',
    },
  },
};

export const serviceOrder = sharedServices;

export function getLocaleContent(locale) {
  return content[locale] ?? content.de;
}

export function getServiceEntries(locale) {
  const localeContent = getLocaleContent(locale);
  return serviceOrder.map((slug) => ({ slug, ...localeContent.services[slug] }));
}
