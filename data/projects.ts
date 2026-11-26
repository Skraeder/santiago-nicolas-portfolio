export type Language = "en" | "es";
export type Category = "data" | "product" | "finance";
export type Localized = { en: string; es: string };

export type Project = {
  slug: string;
  number: string;
  category: Category;
  year: string;
  name: string;
  eyebrow: Localized;
  tagline: Localized;
  description: Localized;
  problem: Localized;
  approach: Localized;
  outcome: Localized;
  limitation: Localized;
  role: Localized;
  status: Localized;
  technologies: string[];
  signals: { value: string; label: Localized }[];
  visual: "flight" | "irrigation" | "frame" | "gap" | "energy" | "process";
  featured?: boolean;
  external?: { label: string; url: string };
};

export const projects: Project[] = [
  {
    slug: "flight-delay-intelligence", number: "01", category: "data", year: "2026", name: "Flight Delay Intelligence",
    eyebrow: { en: "Aviation · Big Data · Machine Learning", es: "Aviación · Big Data · Machine Learning" },
    tagline: { en: "How far can a delay travel?", es: "¿Hasta dónde puede viajar un retraso?" },
    description: { en: "A research-led data system exploring delay risk, aircraft rotations and financial scenarios across millions of historical flights.", es: "Un sistema de investigación de datos para estudiar el riesgo, la propagación y los escenarios económicos de retrasos aéreos." },
    problem: { en: "Flight delays are not isolated events. Their occurrence, duration and propagation are difficult to understand from a single metric.", es: "Los retrasos no son eventos aislados. Su ocurrencia, duración y propagación son difíciles de comprender con una sola métrica." },
    approach: { en: "Designed a Bronze–Silver–Gold analytical workflow in Databricks, evaluated XGBoost classifiers with out-of-time testing, studied plausible consecutive aircraft legs, and built retrospective Monte Carlo scenarios for itineraries.", es: "Desarrollamos un flujo Bronze–Silver–Gold en Databricks, evaluamos clasificadores XGBoost temporalmente, analizamos vuelos consecutivos plausibles y construimos simulaciones retrospectivas Monte Carlo." },
    outcome: { en: "8.65 million analyzed flights; weather-model ROC-AUC 0.6917 on an out-of-time test; 4.42 million plausible aircraft transitions analyzed. A Streamlit analytical prototype presents the results.", es: "8.65 millones de vuelos analizados; ROC-AUC 0.6917 del modelo con clima en prueba temporal; 4.42 millones de transiciones plausibles. Los resultados se muestran en un prototipo Streamlit." },
    limitation: { en: "Historical weather is not a verified advance forecast; aircraft transitions establish association, not causation. Monte Carlo uses historical distributions and editable assumptions rather than live operational predictions.", es: "El clima histórico no equivale a un pronóstico disponible con anticipación; las transiciones indican asociación, no causalidad. Monte Carlo utiliza distribuciones históricas y supuestos editables." },
    role: { en: "Advanced analytics, model evaluation, aircraft-rotation analysis, financial scenarios and interactive presentation, working collaboratively with the team.", es: "Analítica avanzada, evaluación de modelos, análisis de propagación, escenarios financieros y presentación interactiva, en colaboración con el equipo." },
    status: { en: "Academic research · Functional prototype", es: "Investigación académica · Prototipo funcional" },
    technologies: ["Databricks", "PySpark", "SQL", "Delta Lake", "XGBoost", "Python", "Monte Carlo", "Streamlit"],
    signals: [{ value: "8.65M", label: { en: "flights studied", es: "vuelos analizados" } }, { value: "0.6917", label: { en: "ROC-AUC (weather)", es: "ROC-AUC (clima)" } }, { value: "4.42M", label: { en: "plausible leg pairs", es: "pares plausibles" } }],
    visual: "flight", featured: true,
    external: { label: "GitHub", url: "https://github.com/GUEVARA21/flight-delay-bigdata" }
  },
  {
    slug: "predicting-irrigation-need", number: "02", category: "data", year: "2026", name: "Predicting Irrigation Need",
    eyebrow: { en: "Agriculture · Data preparation · Classification", es: "Agricultura · Preparación de datos · Clasificación" },
    tagline: { en: "Can data make irrigation more informed?", es: "¿Pueden los datos ayudar a decidir cuándo regar?" },
    description: { en: "A multiclass irrigation-needs challenge combining soil, weather, crop and operational variables to prepare reliable inputs for modeling.", es: "Un problema de clasificación multiclase que combina datos de suelo, clima, cultivo y operación para preparar información confiable." },
    problem: { en: "Irrigation decisions depend on more than weather alone; soil conditions, crop development and prior irrigation must be considered together.", es: "La necesidad de riego depende de más que el clima: deben considerarse suelo, crecimiento del cultivo e irrigación previa." },
    approach: { en: "Explored 630,000 tabular records and 20 predictors, checked nulls and duplicates, standardized seasons, examined Pearson and Cramér's V relationships, and designed derived features including Water Balance and Soil Stress Index.", es: "Exploramos 630,000 registros y 20 variables predictoras, auditamos nulos y duplicados, estandarizamos temporadas, analizamos Pearson y V de Cramér y construimos variables como Water Balance y Soil Stress Index." },
    outcome: { en: "An EDA and preprocessing workflow prepared for a three-class target: Low, Medium and High. Balanced Accuracy was chosen as the competition metric; no final team model score is claimed here.", es: "Un flujo EDA y de preprocesamiento preparado para tres clases: Low, Medium y High. Balanced Accuracy es la métrica de evaluación; aquí no atribuimos un resultado final no verificado." },
    limitation: { en: "The source available for this case documents the first milestone (EDA and preparation), not a verified final competition submission or achieved score.", es: "La evidencia disponible documenta el primer avance (EDA y preparación), no una entrega final ni una puntuación comprobada de la competencia." },
    role: { en: "Collaborative project in Business Data Science; exploratory analysis and feature-preparation workflow.", es: "Proyecto colaborativo de Ciencia de Datos para Negocios; análisis exploratorio y preparación de variables." },
    status: { en: "Academic project · EDA milestone", es: "Proyecto académico · Avance EDA" },
    technologies: ["Python", "Pandas", "EDA", "Feature Engineering", "Classification"],
    signals: [{ value: "630K", label: { en: "records", es: "registros" } }, { value: "20", label: { en: "predictors", es: "variables predictoras" } }, { value: "3", label: { en: "target classes", es: "clases objetivo" } }],
    visual: "irrigation", featured: true
  },
  {
    slug: "frame-private-archive", number: "03", category: "product", year: "2026", name: "FRAME · Private Archive",
    eyebrow: { en: "Product engineering · Physical–digital concept", es: "Ingeniería de producto · Concepto físico–digital" },
    tagline: { en: "A physical home for digital memories.", es: "Un espacio físico para recuerdos digitales." },
    description: { en: "A modular picture-frame concept with interchangeable story cartridges and a connected digital experience envisioned around personalization, AR and VR.", es: "Un concepto de marco modular con cartuchos intercambiables y una experiencia digital planteada alrededor de personalización, AR y VR." },
    problem: { en: "Personal memories are scattered across devices. FRAME explores how a reusable physical object can make a personal archive more tangible.", es: "Los recuerdos personales quedan dispersos entre dispositivos. FRAME explora cómo un objeto reutilizable puede hacer más tangible un archivo personal." },
    approach: { en: "Specified a 360×460 mm modular frame, interchangeable cartridges, mechanical guides, technical drawings, a basic 3D geometry model, PERT/Gantt planning, tolerances, maintenance and proposed digital interfaces.", es: "Especificamos un marco modular de 360×460 mm, cartuchos intercambiables, guías mecánicas, planos, modelo geométrico 3D básico, PERT/Gantt, tolerancias, mantenimiento e interfaces digitales propuestas." },
    outcome: { en: "Delivered a technical concept with product architecture, design calculations, bills of materials and verification plans. AR, VR, physical fabrication and AI integration are proposed, not demonstrated as completed.", es: "Entregamos concepto técnico con arquitectura, cálculos, lista de materiales y plan de verificación. AR, VR, fabricación física e IA están planteados, no acreditados como implementaciones terminadas." },
    limitation: { en: "The technical memorandum does not verify fabrication, load testing, working AR/VR or a production-grade private archive. Cost figures are preliminary assumptions.", es: "La memoria técnica no verifica fabricación, pruebas de carga, AR/VR funcional ni archivo privado de producción. Los costos son estimaciones preliminares." },
    role: { en: "Product concept, technical planning, geometric design and digital-experience direction within an academic team.", es: "Concepto de producto, planeación técnica, diseño geométrico y dirección de experiencia digital dentro de un equipo académico." },
    status: { en: "Concept and technical prototype design", es: "Concepto y diseño técnico de prototipo" },
    technologies: ["CAD concept", "PERT / Gantt", "Product Design", "AR / VR concept", "UX"],
    signals: [{ value: "17", label: { en: "part groups specified", es: "grupos de piezas" } }, { value: "3", label: { en: "story cartridges", es: "cartuchos" } }, { value: "360×460", label: { en: "frame size (mm)", es: "medidas del marco (mm)" } }],
    visual: "frame", featured: true
  },
  {
    slug: "gap-cbx-investment-case", number: "04", category: "finance", year: "2026", name: "GAP × CBX",
    eyebrow: { en: "Independent research · Investment banking", es: "Investigación independiente · Banca de inversión" },
    tagline: { en: "Reading the deal behind the headline.", es: "Entender la transacción detrás del titular." },
    description: { en: "An independent investment-banking case study reviewing published transaction disclosures and financial operating assumptions.", es: "Un caso independiente de banca de inversión que estudia comunicados públicos sobre una transacción y sus supuestos financieros y operativos." },
    problem: { en: "Transaction headlines compress complex details about valuation, consideration and operating performance.", es: "Los titulares sobre adquisiciones simplifican aspectos complejos de valoración, contraprestación y desempeño operativo." },
    approach: { en: "Reviewing SEC disclosures, historical revenue, EBITDA and passenger-crossing information, and separating proposed 2025 share-and-cash terms from later results.", es: "Revisión de reportes SEC, ingresos, EBITDA y cruces de pasajeros, distinguiendo los términos propuestos en 2025 de los resultados posteriores." },
    outcome: { en: "Research and valuation structure in progress; no final investment recommendation is asserted.", es: "Investigación y estructura de valoración en desarrollo; no afirmamos una recomendación definitiva de inversión." },
    limitation: { en: "Case-study estimates are based on public disclosures and should not be mistaken for company guidance or investment advice.", es: "Las estimaciones del caso se basan en información pública y no equivalen a proyecciones oficiales ni asesoría de inversión." },
    role: { en: "Independent research and financial analysis.", es: "Investigación independiente y análisis financiero." },
    status: { en: "Independent case study · In progress", es: "Caso independiente · En desarrollo" },
    technologies: ["SEC Filings", "Financial Analysis", "Valuation", "Scenario Analysis"],
    signals: [{ value: "SEC", label: { en: "public disclosures", es: "documentos públicos" } }, { value: "2025", label: { en: "proposed terms studied", es: "términos estudiados" } }],
    visual: "gap"
  },
  {
    slug: "energy-financial-forecasting", number: "05", category: "finance", year: "2025", name: "Energy Financial Forecasting",
    eyebrow: { en: "Financial modeling · Scenario planning", es: "Modelación financiera · Planeación por escenarios" },
    tagline: { en: "Financial futures are built from assumptions.", es: "Los futuros financieros se construyen con supuestos." },
    description: { en: "A four-year scenario-based financial forecast for an energy company, created with an international academic team.", es: "Proyección financiera de cuatro años por escenarios para una empresa energética, desarrollada con un equipo académico internacional." },
    problem: { en: "Different operating assumptions can materially change the trajectory of an energy business.", es: "Diferentes supuestos operativos pueden modificar de forma importante la trayectoria de una empresa energética." },
    approach: { en: "Developed a four-year financial projection and tested how changes in key business assumptions influence scenario outcomes.", es: "Desarrollamos una proyección financiera de cuatro años y evaluamos cómo cambian los resultados al variar supuestos importantes del negocio." },
    outcome: { en: "A structured scenario-modeling exercise; figures are not presented here because the supporting model is not included in this starter.", es: "Ejercicio estructurado de modelación por escenarios; no mostramos cifras porque el modelo de soporte todavía no está integrado en este portafolio." },
    limitation: { en: "Scenario forecasts depend on assumptions and are not guaranteed business results.", es: "Las proyecciones dependen de supuestos y no garantizan resultados reales." },
    role: { en: "Collaborative financial forecasting and scenario analysis.", es: "Proyección financiera colaborativa y análisis de escenarios." },
    status: { en: "Academic project · 2025", es: "Proyecto académico · 2025" },
    technologies: ["Financial Modeling", "Forecasting", "Scenario Analysis"],
    signals: [{ value: "4", label: { en: "forecast years", es: "años proyectados" } }],
    visual: "energy"
  }
  ,{
    slug: "process-mapping-talent-analytics", number: "06", category: "data", year: "2026", name: "Process Mapping & Talent Analytics",
    eyebrow: { en: "Operations · Process design · People analytics", es: "Operaciones · Diseño de procesos · Analítica del talento" },
    tagline: { en: "A hiring process is a system of decisions.", es: "Reclutar también es diseñar decisiones." },
    description: { en: "A service-learning exercise mapping recruitment and performance evaluation workflows in Monday.com, with human oversight and proposed automation.", es: "Proyecto de servicio social para mapear reclutamiento y evaluación del desempeño en Monday.com, con supervisión humana y automatizaciones propuestas." },
    problem: { en: "Unclear handoffs and disconnected evaluations make recruitment difficult to monitor and improve.", es: "Los pasos y decisiones poco claros dificultan medir y mejorar un proceso de contratación." },
    approach: { en: "Mapped roles and interview filters, specified psychometric handoffs, an HR–area manager RACI, quarterly OKRs, and a conceptual 9-box performance/potential review.", es: "Mapeamos roles y filtros, entrevistas, pruebas psicométricas, RACI, OKRs trimestrales y una matriz 9-box conceptual." },
    outcome: { en: "A structured process model with proposed decision points and measurable recruitment duration, not a claims of fully deployed automations.", es: "Modelo estructurado del proceso con decisiones y un KPI de tiempo de reclutamiento, sin afirmar automatizaciones productivas." },
    limitation: { en: "AI-assisted CV matching is a proposed workflow, not a validated hiring system. This interactive example uses no employee records.", es: "La comparación de CV por IA es un flujo propuesto, no un sistema validado de selección. El ejemplo interactivo no contiene datos personales." },
    role: { en: "Process analysis, workflow diagrams, role consolidation and documented decision logic in collaboration with institutional stakeholders.", es: "Análisis de procesos, diagramación, consolidación de roles y documentación de reglas de decisión junto con responsables institucionales." },
    status: { en: "Service-learning · Process design", es: "Servicio social · Diseño de procesos" },
    technologies: ["Monday.com", "Process Mapping", "RACI", "OKR", "9-box"],
    signals: [{value:"2",label:{en:"interview filters",es:"filtros de entrevista"}}, {value:"4",label:{en:"quarterly reviews",es:"revisiones trimestrales"}}],
    visual: "process"
  }

];

export const experiences = [
  {company: "DiDi", title: {en:"Driver Growth Operations Intern", es:"Becario · Driver Growth Operations"}, period: "2026", summary: {en:"Cohort segmentation and regional campaign performance analysis across Mexico and Latin America, using SQL and spreadsheets to study comeback volume, trips, retention and ROI.", es:"Segmentación de cohortes y análisis regional de campañas en México y Latinoamérica mediante SQL y hojas de cálculo para estudiar reactivación, viajes, retención y ROI."}, methods: ["SQL", "Cohorts", "Retention", "ROI"]},
  {company: "KONNEN", title: {en:"Innovation & Project Development", es:"Innovación y desarrollo de proyectos"}, period: "2023–2025", summary: {en:"Supported IROSHIP, a logistics initiative focused on shipment monitoring, security and traceability, and contributed to operational/financial BI reporting.", es:"Colaboración en IROSHIP, una iniciativa logística enfocada en monitoreo, seguridad y trazabilidad de envíos, además de reportes operativos y financieros de BI."}, methods: ["Logistics", "BI", "Process Improvement", "Traceability"]}
];

export const translation = {
  en: {
    work: "Selected work", about: "About", experience: "Experience", contact: "Contact", tag: "INDUSTRIAL ENGINEERING · DATA-DRIVEN INNOVATION", heroA: "Research with", heroB: "a point of view.", heroDescription: "I work between data, operations and product. The work here shows what we tested, what we learned and what is still uncertain.", explore: "Explore the work", introIndex: "A CURATED RESEARCH INDEX", indexTitle: "Different problems. One way of thinking.", indexDesc: "Six case studies across prediction, physical–digital product design and financial reasoning. Each one asks a different question.", all: "All", data: "Data & AI", product: "Product & design", finance: "Finance & strategy", view: "Explore case", proTitle: "Experience in the field.", proDesc: "Professional contexts where analytical thinking meets operational reality.", note: "Professional case studies are descriptive; proprietary data and internal dashboards are intentionally omitted.", aboutTitle: "An engineer, not limited to one discipline.", aboutBody: "I study Industrial Engineering with a focus on Data-Driven Innovation at Universidad Panamericana (expected graduation June 2028). My interests connect analytical methods, financial reasoning and building useful digital products.", aboutEnd: "I care about the question as much as the model.", contactTitle: "A note is enough.", contactBody: "Tell me what you are working on.", email: "Email me", linkedin: "LinkedIn", bottom: "Built with care. Independent portfolio; collaborative work credited within each case.", back: "Back to all projects", problem: "The question", method: "What we built", result: "Evidence & outcome", caveat: "What the result does not claim", role: "My contribution", tools: "Methods & tools", status: "Project status", source: "View project repository", further: "Next case", evidence: "Evidence over decoration."
  },
  es: {
    work: "Proyectos", about: "Acerca de mí", experience: "Experiencia", contact: "Contacto", tag: "INGENIERÍA INDUSTRIAL · INNOVACIÓN BASADA EN DATOS", heroA: "Datos que dejan", heroB: "preguntas abiertas.", heroDescription: "Trabajo entre datos, operaciones y producto. Aquí muestro lo que probamos, lo que aprendimos y lo que todavía no sabemos.", explore: "Explorar proyectos", introIndex: "ÍNDICE DE INVESTIGACIONES", indexTitle: "Problemas distintos. Una forma de pensar.", indexDesc: "Seis casos que abarcan predicción, diseño físico–digital y razonamiento financiero. Cada uno plantea una pregunta distinta.", all: "Todos", data: "Datos e IA", product: "Producto y diseño", finance: "Finanzas y estrategia", view: "Explorar caso", proTitle: "Experiencia en operación.", proDesc: "Entornos profesionales donde el análisis se enfrenta a problemas reales.", note: "Los casos profesionales son descriptivos; omitimos datos privados y dashboards internos.", aboutTitle: "Ingeniería sin limitarse a una disciplina.", aboutBody: "Estudio Ingeniería Industrial con enfoque en Innovación Basada en Datos en la Universidad Panamericana (termino en junio de 2028). Me interesan la analítica, las finanzas y construir productos digitales que sirvan.", aboutEnd: "Me importa tanto la pregunta como el modelo.", contactTitle: "Podemos conversar.", contactBody: "Cuéntame en qué estás trabajando.", email: "Escríbeme", linkedin: "LinkedIn", bottom: "Construido con intención. Portafolio individual; se reconocen colaboraciones en cada proyecto.", back: "Volver a proyectos", problem: "La pregunta", method: "Lo que construimos", result: "Evidencia y resultados", caveat: "Qué no podemos afirmar", role: "Mi contribución", tools: "Métodos y herramientas", status: "Estado del proyecto", source: "Ver repositorio", further: "Siguiente caso", evidence: "Evidencia antes que decoración."
  }
} as const;
