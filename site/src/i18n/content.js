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
      { id: "home", label: "Fresh Builds" },
      { id: "experience", label: "Journey" },
      { id: "skills", label: "Inventory" },
      { id: "projects", label: "Side Quests" },
      { id: "contact", label: "Pigeon Post" },
    ],
    pagesLabel: "Sections",
    pages: [
      { id: "home", label: "Home" },
      { id: "experience", label: "Journey" },
      { id: "skills", label: "Inventory" },
      { id: "projects", label: "Side Quests & Pigeons" },
    ],
    hero: {
      eyebrow: "Tech Lead at Omterra (formerly Siemens Energy)",
      greetings: ["Hey there!", "Servus!", "नमस्ते!"],
      iam: "I'm",
      intro:
        "Berlin-based data wrangler. I take messy SAP and PLM data, give it a good scrub on Snowflake, and turn it into Streamlit apps and dashboards the Gas Insulated Switchgear team actually likes using. Background in data analysis, machine learning, and electronics. I work AI-native, so ideas go from napkin to working product embarrassingly fast.",
      primaryCta: "Say hi 👋",
      photoCaption: "me in 2024 · fresh off the plane ✈",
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
      kinds: { now: "Fresh Build", experience: "Journey", project: "Side Quest" },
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
      title: "Fresh Builds",
      lead: "Hot off the press from the Gas Insulated Switchgear team.",
      items: [
        {
          title: "OneTrack",
          body: "Every part in one place, and zero \"wait, which spreadsheet was that in?\" moments. An internal data product on Snowflake and Streamlit where I build the whole thing, from the data pipelines in the basement to the app people actually click around in.",
          tags: ["Snowflake", "Streamlit", "Snowpark"],
        },
        {
          title: "SupplierLens",
          body: "Keeps an eye on 30 suppliers and politely asks: did you deliver on time, and did you deliver when we actually wanted it? (That's Liefertreue and Wunschtermintreue, for the German speakers.) Built on Snowflake views over SAP MM purchasing data and already in use by the team. No supplier has complained. Yet.",
          tags: ["Snowflake", "SQL", "SAP MM"],
        },
        {
          title: "PLM Data Integration",
          body: "Mission: break Oracle Agile PLM data out of its old home and move it into Snowflake, where it can finally hang out with the rest of the data. Currently scoping it out for the product management team (aka lots of boxes and arrows).",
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
            "Building data products and pipelines on Snowflake, Snowpark, and Streamlit. Basically teaching SAP data some manners.",
          ],
          tags: ["Snowflake", "Snowpark", "Streamlit", "SQL", "Python", "SAP MM"],
        },
        {
          role: "Working Student – Account Management Europe",
          company: "Siemens Energy",
          place: "Erlangen, Germany",
          period: "11/2024 – 08/2026",
          points: [
            "Built financial dashboards so Key Account Managers could make big decisions without squinting at spreadsheets.",
            "Kept Salesforce data clean, tidy, and on its best behavior.",
            "Read the market tea leaves (aka trend analysis) to help business development.",
          ],
          tags: ["Snowflake", "Power BI", "Salesforce", "Tableau", "Excel"],
        },
        {
          role: "Data Analyst Intern",
          company: "QRS Magnovit AG",
          place: "Liechtenstein (remote)",
          period: "11/2022 – 11/2023",
          points: [
            "Wrangled healthcare datasets with SQL and Python, keeping everything clean and HIPAA-proof.",
            "Wrote scheduling algorithms in R that got 20% more patients through the door every day. Waiting rooms hated this one trick.",
            "Built Power BI dashboards that helped push revenue up 15%. Charts go brrr.",
          ],
          tags: ["SQL", "Python", "R", "Power BI"],
        },
        {
          role: "Data Science Intern",
          company: "Omdena",
          place: "Delhi (remote)",
          period: "07/2022 – 10/2022",
          points: [
            "Built a machine learning credit scoring model for 5,000+ smallholder farmers. Fancy math, real-world impact.",
            "Cooked up creditworthiness features with SQL and Pandas so the model stopped guessing.",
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
          grade: "Dropped out. Zuckerberg would approve.",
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
      { id: "home", label: "Frisch gebaut" },
      { id: "experience", label: "Reise" },
      { id: "skills", label: "Inventar" },
      { id: "projects", label: "Nebenquests" },
      { id: "contact", label: "Brieftaube" },
    ],
    pagesLabel: "Abschnitte",
    pages: [
      { id: "home", label: "Start" },
      { id: "experience", label: "Reise" },
      { id: "skills", label: "Inventar" },
      { id: "projects", label: "Nebenquests & Tauben" },
    ],
    hero: {
      eyebrow: "Tech Lead bei Omterra (ehemals Siemens Energy)",
      greetings: ["Servus!", "Hey!", "नमस्ते!", "Moin!"],
      iam: "Ich bin",
      intro:
        "Datenbändiger aus Berlin. Ich nehme chaotische SAP- und PLM-Daten, schrubbe sie auf Snowflake ordentlich durch und baue daraus Streamlit-Apps und Dashboards, die das Team für gasisolierte Schaltanlagen tatsächlich gern benutzt. Hintergrund in Datenanalyse, Machine Learning und Elektronik. Ich arbeite KI-nativ – Ideen werden bei mir peinlich schnell vom Bierdeckel zum fertigen Produkt.",
      primaryCta: "Sag Hallo 👋",
      photoCaption: "ich in 2024 · frisch gelandet ✈",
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
      kinds: { now: "Frisch gebaut", experience: "Reise", project: "Nebenquest" },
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
      title: "Frisch gebaut",
      lead: "Druckfrisch aus dem Team für gasisolierte Schaltanlagen.",
      items: [
        {
          title: "OneTrack",
          body: "Alle Teile an einem Ort und nie wieder \"Moment, in welcher Excel stand das nochmal?\". Ein internes Datenprodukt auf Snowflake und Streamlit, das ich komplett baue – von den Datenpipelines im Keller bis zur App, in der die Leute tatsächlich rumklicken.",
          tags: ["Snowflake", "Streamlit", "Snowpark"],
        },
        {
          title: "SupplierLens",
          body: "Behält 30 Lieferanten im Blick und fragt höflich nach: Pünktlich geliefert? Und auch dann, wann wir es wirklich wollten? (Kurz: Liefertreue und Wunschtermintreue.) Gebaut auf Snowflake-Views über SAP-MM-Einkaufsdaten und schon im Team im Einsatz. Beschwert hat sich noch kein Lieferant. Noch nicht.",
          tags: ["Snowflake", "SQL", "SAP MM"],
        },
        {
          title: "PLM-Datenintegration",
          body: "Mission: Oracle-Agile-PLM-Daten aus ihrem alten Zuhause befreien und nach Snowflake umziehen, wo sie endlich mit den anderen Daten abhängen können. Gerade in der Konzeptphase fürs Produktmanagement (aka sehr viele Kästchen und Pfeile).",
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
            "Entwicklung von Datenprodukten und Pipelines mit Snowflake, Snowpark und Streamlit. Kurz: Ich bringe SAP-Daten Manieren bei.",
          ],
          tags: ["Snowflake", "Snowpark", "Streamlit", "SQL", "Python", "SAP MM"],
        },
        {
          role: "Werkstudent – Account Management Europa",
          company: "Siemens Energy",
          place: "Erlangen, Deutschland",
          period: "11/2024 – 08/2026",
          points: [
            "Finanz-Dashboards gebaut, damit Key Account Manager große Entscheidungen treffen können, ohne in Tabellen zu blinzeln.",
            "Salesforce-Daten sauber, ordentlich und brav gehalten.",
            "Im Kaffeesatz des Marktes gelesen (aka Trendanalyse), um das Business Development zu unterstützen.",
          ],
          tags: ["Snowflake", "Power BI", "Salesforce", "Tableau", "Excel"],
        },
        {
          role: "Praktikant Data Analytics",
          company: "QRS Magnovit AG",
          place: "Liechtenstein (remote)",
          period: "11/2022 – 11/2023",
          points: [
            "Gesundheitsdaten mit SQL und Python gebändigt – sauber und HIPAA-fest.",
            "Terminplanungsalgorithmen in R geschrieben, die täglich 20 % mehr Patienten durch die Tür brachten. Wartezimmer hassen diesen Trick.",
            "Power-BI-Dashboards gebaut, die den Umsatz um 15 % nach oben geschoben haben. Diagramme go brrr.",
          ],
          tags: ["SQL", "Python", "R", "Power BI"],
        },
        {
          role: "Praktikant Data Science",
          company: "Omdena",
          place: "Delhi (remote)",
          period: "07/2022 – 10/2022",
          points: [
            "Ein Machine-Learning-Kreditscoring-Modell für über 5.000 Kleinbauern gebaut. Schicke Mathematik, echte Wirkung.",
            "Kreditwürdigkeits-Features mit SQL und Pandas zusammengekocht, damit das Modell nicht mehr rät.",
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
          grade: "Abgebrochen. Zuckerberg wäre stolz.",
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
