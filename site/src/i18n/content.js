export const email = "akshatsafya@gmail.com";

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/akshat-safya/" },
  { label: "X", href: "https://x.com/me_safya" },
  { label: "Instagram", href: "https://www.instagram.com/me.safya/" },
];

export const content = {
  en: {
    meta: {
      title: "Akshat Safya – Tech Lead",
      description:
        "Tech Lead at Omterra (formerly Siemens Energy) in Berlin, building internal data products with Snowflake, Streamlit, SQL, and Python.",
    },
    nav: [
      { id: "home", label: "Cooking" },
      { id: "skills", label: "Inventory" },
      { id: "experience", label: "Journey" },
      { id: "projects", label: "Side Quests" },
      { id: "contact", label: "Pigeon Post" },
    ],
    pagesLabel: "Sections",
    pages: [
      { id: "home", label: "Home" },
      { id: "skills", label: "Inventory" },
      { id: "experience", label: "Journey" },
      { id: "projects", label: "Side Quests & Pigeons" },
    ],
    hero: {
      eyebrow: "Tech Lead at Omterra (formerly Siemens Energy)",
      greetings: ["Hey there!", "Servus!", "Namaste!"],
      iam: "I'm",
      intro:
        "Berlin-based data wrangler. I take messy SAP and PLM data, give it a good scrub on Snowflake, and turn it into Streamlit apps and dashboards the Gas Insulated Switchgear team actually likes using. Background in data analysis, machine learning, and electronics. I work AI-native, so ideas go from napkin to working product embarrassingly fast.",
      primaryCta: "Say hi 👋",
    },
    skills: {
      title: "Inventory",
      hint: "Tap any skill and I'll show you everywhere I've used it. Receipts included.",
      explorer: "Skill Explorer",
      launch: "Explore skills",
      pick: "Pick a skill to see everywhere I've used it.",
      usedInOne: "1 match",
      usedInMany: "{n} matches",
      prev: "Previous match",
      next: "Next match",
      close: "Close explorer",
      kinds: { now: "Now", experience: "Experience", project: "Project" },
      groups: [
        {
          id: "data",
          wide: true,
          name: "Data Platforms",
          desc: "Where I spend most of my days (and some nights).",
          items: ["Snowflake", "Snowpark", "SQL", "SAP MM Data"],
        },
        {
          id: "ai",
          name: "AI",
          desc: "The robots do the boring bits. I do the fun bits.",
          items: ["Applied Machine Learning", "AI-Native Development"],
        },
        { id: "languages", name: "Languages", desc: "Python first. Always Python first.", items: ["Python", "R", "C"] },
        {
          id: "apps",
          name: "Apps and BI",
          desc: "Turning data into something people actually open.",
          items: ["Streamlit", "Power BI", "Tableau", "Salesforce"],
        },
        { id: "tools", name: "Tools", desc: "The everyday kit. No frills.", items: ["Git", "Jupyter", "MS Office"] },
      ],
    },
    now: {
      title: "What I'm Cooking",
      lead: "Fresh out of the Gas Insulated Switchgear kitchen.",
      items: [
        {
          title: "OneTrack",
          body: "An internal data product built on Snowflake and Streamlit, designing and implementing both the data pipelines and application layer.",
          tags: ["Snowflake", "Streamlit", "Snowpark"],
        },
        {
          title: "SupplierLens",
          body: "Tracks delivery-reliability KPIs such as Liefertreue and Wunschtermintreue for 30 suppliers, built on Snowflake views over SAP MM purchasing data and already in use by the team.",
          tags: ["Snowflake", "SQL", "SAP MM"],
        },
        {
          title: "PLM Data Integration",
          body: "Scoping the extraction of Oracle Agile PLM data into Snowflake for the product management team.",
          tags: ["Snowflake", "Oracle Agile PLM"],
        },
      ],
    },
    experience: {
      title: "The Journey So Far",
      jobs: [
        {
          role: "Tech Lead (Software Developer)",
          company: "Omterra (formerly Siemens Energy)",
          detail: "Product Management, Gas Insulated Switchgear",
          place: "Berlin, Germany",
          period: "09/2026 – Present",
          points: [
            "Building data products and pipelines on Snowflake, Snowpark, and Streamlit.",
          ],
          tags: ["Snowflake", "Snowpark", "Streamlit", "SQL", "Python", "SAP MM"],
        },
        {
          role: "Working Student – Account Management Europe",
          company: "Siemens Energy",
          place: "Erlangen, Germany",
          period: "11/2024 – 08/2026",
          points: [
            "Designed and maintained financial dashboards supporting decision-making for Key Account Managers.",
            "Supported Salesforce data quality, system optimization, and process improvements.",
            "Contributed to business development through market trend analysis.",
          ],
          tags: ["Snowflake", "Power BI", "Salesforce", "Tableau", "Excel"],
        },
        {
          role: "Data Analyst Intern",
          company: "QRS Magnovit AG",
          place: "Liechtenstein (remote)",
          period: "11/2022 – 11/2023",
          points: [
            "Analyzed and managed datasets with SQL and Python while ensuring data integrity and HIPAA compliance.",
            "Developed scheduling algorithms in R that increased daily patient throughput by 20%.",
            "Built Power BI dashboards that contributed to a 15% revenue increase.",
          ],
          tags: ["SQL", "Python", "R", "Power BI"],
        },
        {
          role: "Data Science Intern",
          company: "Omdena",
          place: "Delhi (remote)",
          period: "07/2022 – 10/2022",
          points: [
            "Built a machine learning credit scoring model for 5,000+ smallholder farmers.",
            "Engineered creditworthiness features with SQL and Pandas to improve prediction reliability.",
          ],
          tags: ["Applied Machine Learning", "Python", "PyTorch", "Pandas", "SQL", "Git"],
        },
      ],
    },
    projects: {
      title: "Side Quests",
      items: [
        {
          title: "Show Me the Money Dashboard",
          body: "Interactive Power BI dashboard tracking monthly sales, regional performance, and product profitability, with DAX measures for year-over-year growth and running totals.",
          tags: ["Power BI", "DAX", "Power Query", "SQL"],
        },
        {
          title: "Dr. Arduino Will See You Now",
          body: "Arduino UNO sensor rig feeding real-time health parameters into a logistic regression model, reaching 80% accuracy in assessing health status.",
          tags: ["Applied Machine Learning", "Python", "Scikit-Learn", "Arduino", "Jupyter"],
        },
        {
          title: "Crystal Ball for Stocks",
          body: "Regression-based forecasting on historical market data, with feature engineering and PCA for dimensionality reduction.",
          tags: ["Applied Machine Learning", "Python", "Statsmodels", "PCA", "Jupyter", "Git"],
        },
        {
          title: "Plot Twist: You're Looking At It",
          body: "Rebuilt from scratch in Astro with an EN/DE toggle, scroll-driven effects, and a live skill explorer, developed AI-native from the first line of code. Latest update: shipped at 1 a.m. over a voice call.",
          tags: ["Astro", "AI-Native Development", "Git"],
        },
      ],
    },
    education: {
      title: "Where I Learned Stuff",
      items: [
        {
          degree: "Master's Studies, Information and Communication Technology",
          school: "Friedrich-Alexander-Universität Erlangen-Nürnberg",
          period: "04/2024 – 08/2026",
        },
        {
          degree: "Bachelor of Technology, Electronics and Communication Engineering",
          school: "Gautam Buddha University",
          period: "07/2019 – 06/2023",
          grade: "CGPA 8.51 / 10",
        },
      ],
    },
    contact: {
      title: "Pigeon Post",
      lead: "Up for a chat about data, energy, building fast with AI… or just life. Slide in.",
    },
    footer: "Built with love and questionable sleep hours",
  },

  de: {
    meta: {
      title: "Akshat Safya – Tech Lead",
      description:
        "Tech Lead bei Omterra (ehemals Siemens Energy) in Berlin. Ich entwickle interne Datenprodukte mit Snowflake, Streamlit, SQL und Python.",
    },
    nav: [
      { id: "home", label: "Küche" },
      { id: "skills", label: "Inventar" },
      { id: "experience", label: "Reise" },
      { id: "projects", label: "Nebenquests" },
      { id: "contact", label: "Brieftaube" },
    ],
    pagesLabel: "Abschnitte",
    pages: [
      { id: "home", label: "Start" },
      { id: "skills", label: "Inventar" },
      { id: "experience", label: "Reise" },
      { id: "projects", label: "Nebenquests & Tauben" },
    ],
    hero: {
      eyebrow: "Tech Lead bei Omterra (ehemals Siemens Energy)",
      greetings: ["Servus!", "Hey!", "Namaste!", "Moin!"],
      iam: "Ich bin",
      intro:
        "Datenbändiger aus Berlin. Ich nehme chaotische SAP- und PLM-Daten, schrubbe sie auf Snowflake ordentlich durch und baue daraus Streamlit-Apps und Dashboards, die das Team für gasisolierte Schaltanlagen tatsächlich gern benutzt. Hintergrund in Datenanalyse, Machine Learning und Elektronik. Ich arbeite KI-nativ – Ideen werden bei mir peinlich schnell vom Bierdeckel zum fertigen Produkt.",
      primaryCta: "Sag Hallo 👋",
    },
    skills: {
      title: "Inventar",
      hint: "Tipp auf eine Kenntnis und ich zeig dir, wo ich sie überall eingesetzt habe. Mit Belegen.",
      explorer: "Skill-Explorer",
      launch: "Kenntnisse erkunden",
      pick: "Wähle eine Kenntnis, um zu sehen, wo ich sie überall eingesetzt habe.",
      usedInOne: "1 Treffer",
      usedInMany: "{n} Treffer",
      prev: "Vorheriger Treffer",
      next: "Nächster Treffer",
      close: "Explorer schließen",
      kinds: { now: "Aktuell", experience: "Erfahrung", project: "Projekt" },
      groups: [
        {
          id: "data",
          wide: true,
          name: "Datenplattformen",
          desc: "Hier verbringe ich die meisten Tage (und manche Nächte).",
          items: ["Snowflake", "Snowpark", "SQL", "SAP-MM-Daten"],
        },
        {
          id: "ai",
          name: "KI",
          desc: "Die Roboter machen das Langweilige, ich den spaßigen Teil.",
          items: ["Angewandtes Machine Learning", "KI-native Entwicklung"],
        },
        { id: "languages", name: "Sprachen", desc: "Python zuerst. Immer Python zuerst.", items: ["Python", "R", "C"] },
        {
          id: "apps",
          name: "Apps und BI",
          desc: "Aus Daten wird etwas, das Leute wirklich öffnen.",
          items: ["Streamlit", "Power BI", "Tableau", "Salesforce"],
        },
        { id: "tools", name: "Werkzeuge", desc: "Das tägliche Handwerkszeug. Ohne Schnickschnack.", items: ["Git", "Jupyter", "MS Office"] },
      ],
    },
    now: {
      title: "Was gerade auf dem Herd steht",
      lead: "Frisch aus der Küche für gasisolierte Schaltanlagen.",
      items: [
        {
          title: "OneTrack",
          body: "Ein internes Datenprodukt auf Snowflake und Streamlit. Ich verantworte sowohl die Datenpipelines als auch die Anwendungsebene.",
          tags: ["Snowflake", "Streamlit", "Snowpark"],
        },
        {
          title: "SupplierLens",
          body: "Misst Liefer-KPIs wie Liefertreue und Wunschtermintreue für 30 Lieferanten – auf Basis von Snowflake-Views über SAP-MM-Einkaufsdaten und bereits im Einsatz im Team.",
          tags: ["Snowflake", "SQL", "SAP MM"],
        },
        {
          title: "PLM-Datenintegration",
          body: "Konzeption der Extraktion von Oracle-Agile-PLM-Daten nach Snowflake für das Produktmanagement.",
          tags: ["Snowflake", "Oracle Agile PLM"],
        },
      ],
    },
    experience: {
      title: "Mein bisheriger Weg",
      jobs: [
        {
          role: "Tech Lead (Softwareentwickler)",
          company: "Omterra (ehemals Siemens Energy)",
          detail: "Produktmanagement, gasisolierte Schaltanlagen",
          place: "Berlin, Deutschland",
          period: "09/2026 – heute",
          points: [
            "Entwicklung von Datenprodukten und Pipelines mit Snowflake, Snowpark und Streamlit.",
          ],
          tags: ["Snowflake", "Snowpark", "Streamlit", "SQL", "Python", "SAP MM"],
        },
        {
          role: "Werkstudent – Account Management Europa",
          company: "Siemens Energy",
          place: "Erlangen, Deutschland",
          period: "11/2024 – 08/2026",
          points: [
            "Konzeption und Pflege von Finanz-Dashboards zur Entscheidungsunterstützung der Key Account Manager.",
            "Unterstützung bei Datenqualität, Systemoptimierung und Prozessverbesserungen in Salesforce.",
            "Mitarbeit an Business-Development-Initiativen durch Analyse von Markttrends.",
          ],
          tags: ["Snowflake", "Power BI", "Salesforce", "Tableau", "Excel"],
        },
        {
          role: "Praktikant Data Analytics",
          company: "QRS Magnovit AG",
          place: "Liechtenstein (remote)",
          period: "11/2022 – 11/2023",
          points: [
            "Analyse und Verwaltung von Datensätzen mit SQL und Python unter Einhaltung von Datenintegrität und HIPAA.",
            "Entwicklung von Terminplanungsalgorithmen in R, die den täglichen Patientendurchsatz um 20 % steigerten.",
            "Aufbau von Power-BI-Dashboards, die zu 15 % mehr Umsatz beitrugen.",
          ],
          tags: ["SQL", "Python", "R", "Power BI"],
        },
        {
          role: "Praktikant Data Science",
          company: "Omdena",
          place: "Delhi (remote)",
          period: "07/2022 – 10/2022",
          points: [
            "Entwicklung eines Machine-Learning-Kreditscoring-Modells für über 5.000 Kleinbauern.",
            "Feature Engineering mit SQL und Pandas zur Verbesserung der Vorhersagezuverlässigkeit.",
          ],
          tags: ["Angewandtes Machine Learning", "Python", "PyTorch", "Pandas", "SQL", "Git"],
        },
      ],
    },
    projects: {
      title: "Nebenquests",
      items: [
        {
          title: "Wo ist das Geld? Dashboard",
          body: "Interaktives Power-BI-Dashboard zu Monatsumsätzen, regionaler Performance und Produktprofitabilität, mit DAX-Kennzahlen für Vorjahresvergleiche und kumulierte Werte.",
          tags: ["Power BI", "DAX", "Power Query", "SQL"],
        },
        {
          title: "Dr. Arduino hat jetzt Sprechstunde",
          body: "Arduino-UNO-Sensorik liefert Gesundheitsparameter in Echtzeit an ein logistisches Regressionsmodell mit 80 % Genauigkeit.",
          tags: ["Angewandtes Machine Learning", "Python", "Scikit-Learn", "Arduino", "Jupyter"],
        },
        {
          title: "Glaskugel für Aktien",
          body: "Regressionsbasierte Prognosen auf historischen Marktdaten, mit Feature Engineering und PCA zur Dimensionsreduktion.",
          tags: ["Angewandtes Machine Learning", "Python", "Statsmodels", "PCA", "Jupyter", "Git"],
        },
        {
          title: "Plot Twist: Du schaust gerade drauf",
          body: "Von Grund auf neu mit Astro gebaut, mit EN/DE-Umschaltung, scrollgesteuerten Effekten und einem Live-Skill-Explorer – von der ersten Codezeile an KI-nativ entwickelt. Letztes Update: um 1 Uhr nachts per Sprachanruf live gestellt.",
          tags: ["Astro", "KI-native Entwicklung", "Git"],
        },
      ],
    },
    education: {
      title: "Wo ich was gelernt hab",
      items: [
        {
          degree: "Masterstudium Informations- und Kommunikationstechnik",
          school: "Friedrich-Alexander-Universität Erlangen-Nürnberg",
          period: "04/2024 – 08/2026",
        },
        {
          degree: "Bachelor of Technology, Elektronik und Kommunikationstechnik",
          school: "Gautam Buddha University",
          period: "07/2019 – 06/2023",
          grade: "CGPA 8,51 / 10",
        },
      ],
    },
    contact: {
      title: "Brieftaube",
      lead: "Lust auf einen Plausch über Daten, Energie, schnelles Bauen mit KI … oder einfach übers Leben? Schreib mir.",
    },
    footer: "Mit Liebe und fragwürdigen Schlafzeiten gebaut",
  },
};
