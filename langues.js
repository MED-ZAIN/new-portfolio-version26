/* Traductions du site. Le français est écrit dans les pages HTML.
   Chaque ligne : 'texte français exact': ['anglais', 'espagnol', 'arabe'].
   Si vous modifiez un texte français dans une page, modifiez-le aussi ici ;
   un texte absent de cette liste reste affiché en français. */
const TRADUCTIONS = {
// Navigation
"Aller au contenu": ["Skip to content", "Ir al contenido", "انتقل إلى المحتوى"],
"Navigation principale": ["Main navigation", "Navegación principal", "القائمة الرئيسية"],
"Recherche et éducation": ["Research and education", "Investigación y educación", "البحث والتعليم"],
"Publications": ["Publications", "Publicaciones", "المنشورات"],
"Projets": ["Projects", "Proyectos", "المشاريع"],
"Parcours": ["Background", "Trayectoria", "المسار"],
"Compétences": ["Skills", "Competencias", "المهارات"],
"Certificats": ["Certificates", "Certificados", "الشهادات"],
"Blog": ["Blog", "Blog", "المدونة"],
"Contact": ["Contact", "Contacto", "اتصل بي"],
"E-mail": ["Email", "Correo", "البريد"],
"WhatsApp": ["WhatsApp", "WhatsApp", "واتساب"],
"Changer de thème": ["Change theme", "Cambiar de tema", "تغيير المظهر"],
"Menu": ["Menu", "Menú", "القائمة"],
"Langue": ["Language", "Idioma", "اللغة"],
"Retour au portfolio": ["Back to portfolio", "Volver al portafolio", "العودة إلى الملف المهني"],
"Mohamed ZAIN, © 2027 Maroc": ["Mohamed ZAIN, © 2027 Morocco", "Mohamed ZAIN, © 2027 Marruecos", "Mohamed ZAIN، © 2027 المغرب"],

// Accueil
"Mohamed ZAIN, étudiant PhD et ingénieur d'État": ["Mohamed ZAIN, PhD student and State Engineer", "Mohamed ZAIN, estudiante de doctorado e ingeniero de Estado", "Mohamed ZAIN، طالب دكتوراه ومهندس دولة"],
"Étudiant PhD en blockchain et systèmes distribués à l'Université Ibn Zohr, ingénieur d'État en génie informatique, option génie logiciel. 16 ans d'expérience au sein des Forces Royales Air. Agadir, Maroc.": ["PhD student in blockchain and distributed systems at Ibn Zohr University, State Engineer in computer engineering, software engineering track. 16 years of experience in the Royal Moroccan Air Force. Agadir, Morocco.", "Estudiante de doctorado en blockchain y sistemas distribuidos en la Universidad Ibn Zohr, ingeniero de Estado en informática, especialidad en ingeniería de software. 16 años de experiencia en las Fuerzas Reales Aéreas de Marruecos. Agadir, Marruecos.", "طالب دكتوراه في البلوك تشين والأنظمة الموزعة بجامعة ابن زهر، ومهندس دولة في الهندسة المعلوماتية، تخصص هندسة البرمجيات. 16 سنة من الخبرة في القوات الملكية الجوية. أكادير، المغرب."],
"Étudiant PhD et ingénieur d'État en génie informatique, option génie logiciel": ["PhD student and State Engineer in computer engineering, software engineering track", "Estudiante de doctorado e ingeniero de Estado en informática, especialidad en ingeniería de software", "طالب دكتوراه ومهندس دولة في الهندسة المعلوماتية، تخصص هندسة البرمجيات"],
"Je prépare actuellement un doctorat en blockchain et systèmes distribués. Je travaille également dans les domaines du DevOps, de la sécurité des réseaux, de la cybersécurité et des centres opérationnels de sécurité (SOC).": ["I am currently preparing a PhD in blockchain and distributed systems. I also work in DevOps, network security, cybersecurity and security operations centers (SOC).", "Actualmente preparo un doctorado en blockchain y sistemas distribuidos. También trabajo en los ámbitos de DevOps, la seguridad de redes, la ciberseguridad y los centros de operaciones de seguridad (SOC).", "أُعِدّ حاليًا أطروحة دكتوراه في البلوك تشين والأنظمة الموزعة. أعمل أيضًا في مجالات DevOps وأمن الشبكات والأمن السيبراني ومراكز عمليات الأمن (SOC)."],
"Voir mon CV (PDF)": ["View my CV (PDF)", "Ver mi CV (PDF)", "سيرتي الذاتية (PDF)"],
"Portrait de Mohamed ZAIN": ["Portrait of Mohamed ZAIN", "Retrato de Mohamed ZAIN", "صورة Mohamed ZAIN"],
"16 ans": ["16 years", "16 años", "16 سنة"],
"au sein des Forces Royales Air": ["in the Royal Moroccan Air Force", "en las Fuerzas Reales Aéreas de Marruecos", "في القوات الملكية الجوية"],
"en sécurité réseau, cybersécurité, SOC, développement et DevSecOps": ["in network security, cybersecurity, SOC, development and DevSecOps", "en seguridad de redes, ciberseguridad, SOC, desarrollo y DevSecOps", "في أمن الشبكات والأمن السيبراني وSOC والتطوير وDevSecOps"],
"projets et stages réalisés": ["projects and internships completed", "proyectos y prácticas realizados", "مشاريع وتداريب منجزة"],

// Recherche
"Ce sujet réunit mes trois domaines : les mathématiques appliquées, le génie logiciel et la sécurité des réseaux.": ["This topic brings together my three fields: applied mathematics, software engineering and network security.", "Este tema reúne mis tres campos: las matemáticas aplicadas, la ingeniería de software y la seguridad de redes.", "يجمع هذا الموضوع بين مجالاتي الثلاثة: الرياضيات التطبيقية وهندسة البرمجيات وأمن الشبكات."],

// Projets
"Projets et stages": ["Projects and internships", "Proyectos y prácticas", "المشاريع والتداريب"],
"Projet de fin d'études, Union IT Services, Casablanca": ["Final-year project, Union IT Services, Casablanca", "Proyecto de fin de carrera, Union IT Services, Casablanca", "مشروع نهاية الدراسة، Union IT Services، الدار البيضاء"],
"Mars – juillet 2025": ["March – July 2025", "Marzo – julio de 2025", "مارس – يوليوز 2025"],
"Détecter les vulnérabilités du code source avec l'IA": ["Detecting source code vulnerabilities with AI", "Detectar vulnerabilidades en el código fuente con IA", "كشف ثغرات الشيفرة المصدرية بالذكاء الاصطناعي"],
"Voir le lab": ["View the lab", "Ver el laboratorio", "عرض المختبر"],
"Voir la vidéo": ["Watch the video", "Ver el vídeo", "مشاهدة الفيديو"],
"Base de données": ["Database", "Base de datos", "قاعدة البيانات"],
"Frontend": ["Frontend", "Frontend", "الواجهة الأمامية"],
"Backend": ["Backend", "Backend", "الواجهة الخلفية"],
"IA": ["AI", "IA", "الذكاء الاصطناعي"],
"Détection": ["Detection", "Detección", "الكشف"],
"Réponse": ["Response", "Respuesta", "الاستجابة"],
"Renseignement": ["Intelligence", "Inteligencia", "الاستخبارات"],
"Routage": ["Routing", "Enrutamiento", "التوجيه"],
"API REST": ["REST API", "API REST", "REST API"],
"Sécurité des infrastructures réseau": ["Network infrastructure security", "Seguridad de infraestructuras de red", "أمن البنية التحتية للشبكات"],
"Stage de 4ᵉ année, Union IT Services, Casablanca": ["Fourth-year internship, Union IT Services, Casablanca", "Prácticas de 4.º año, Union IT Services, Casablanca", "تدريب السنة الرابعة، Union IT Services، الدار البيضاء"],
"Août – octobre 2024": ["August – October 2024", "Agosto – octubre de 2024", "غشت – أكتوبر 2024"],
"Opérations cyberdéfensives, African Lion": ["Cyber defence operations, African Lion", "Operaciones de ciberdefensa, African Lion", "عمليات الدفاع السيبراني، الأسد الإفريقي"],
"Exercice maroco-américain, État-Major de la Zone Sud, Agadir": ["Moroccan-American exercise, Southern Zone Headquarters, Agadir", "Ejercicio marroquí-estadounidense, Estado Mayor de la Zona Sur, Agadir", "تمرين مغربي أمريكي، قيادة أركان المنطقة الجنوبية، أكادير"],
"Avril 2024": ["April 2024", "Abril de 2024", "أبريل 2024"],
"Initiation à la cybersécurité, African Lion": ["Introduction to cybersecurity, African Lion", "Iniciación a la ciberseguridad, African Lion", "مدخل إلى الأمن السيبراني، الأسد الإفريقي"],
"Mai 2023": ["May 2023", "Mayo de 2023", "ماي 2023"],
"Réservation de billets": ["Ticket booking", "Reserva de billetes", "حجز التذاكر"],
"Application web pour rechercher, réserver et gérer des billets": ["Web application to search, book and manage tickets", "Aplicación web para buscar, reservar y gestionar billetes", "تطبيق ويب للبحث عن التذاكر وحجزها وإدارتها"],
"Janvier – février 2025": ["January – February 2025", "Enero – febrero de 2025", "يناير – فبراير 2025"],
"Application d'e-commerce": ["E-commerce application", "Aplicación de comercio electrónico", "تطبيق للتجارة الإلكترونية"],
"Stage de 3ᵉ année, à distance (Virginie, États-Unis)": ["Third-year internship, remote (Virginia, United States)", "Prácticas de 3.er año, a distancia (Virginia, Estados Unidos)", "تدريب السنة الثالثة عن بعد (فرجينيا، الولايات المتحدة)"],
"Août – octobre 2023": ["August – October 2023", "Agosto – octubre de 2023", "غشت – أكتوبر 2023"],
"Application web Java EE": ["Java EE web application", "Aplicación web Java EE", "تطبيق ويب Java EE"],
"Projet académique, Universiapolis – Polytechnique": ["Academic project, Universiapolis – Polytechnique", "Proyecto académico, Universiapolis – Polytechnique", "مشروع أكاديمي، Universiapolis – Polytechnique"],
"Décembre 2023": ["December 2023", "Diciembre de 2023", "دجنبر 2023"],
"Création de portfolios": ["Portfolio websites", "Creación de portafolios", "إنشاء مواقع شخصية"],
"Projet freelance": ["Freelance project", "Proyecto freelance", "عمل حر"],
"Plateforme de cybersécurité intégrée": ["Integrated cybersecurity platform", "Plataforma de ciberseguridad integrada", "منصة متكاملة للأمن السيبراني"],
"Projet de formation, JobInTech, Agadir": ["Training project, JobInTech, Agadir", "Proyecto de formación, JobInTech, Agadir", "مشروع تكويني، JobInTech، أكادير"],
"Décembre 2025 – avril 2026": ["December 2025 – April 2026", "Diciembre de 2025 – abril de 2026", "دجنبر 2025 – أبريل 2026"],
"Supervision de la sécurité avec Wazuh (SIEM) et détection d'intrusion avec Suricata, complétées par le SOAR et la Threat Intelligence.": ["Security monitoring with Wazuh (SIEM) and intrusion detection with Suricata, complemented by SOAR and threat intelligence.", "Supervisión de la seguridad con Wazuh (SIEM) y detección de intrusiones con Suricata, completadas con SOAR y Threat Intelligence.", "مراقبة أمنية باستخدام Wazuh (SIEM) وكشف التسلل باستخدام Suricata، مع SOAR واستخبارات التهديدات."],
"CodeScan, une application web qui analyse le code source, repère les failles de sécurité et s'appuie sur l'IA pour les examiner.": ["CodeScan, a web application that analyses source code, finds security flaws and uses AI to examine them.", "CodeScan, una aplicación web que analiza el código fuente, localiza fallos de seguridad y se apoya en la IA para examinarlos.", "تطبيق الويب CodeScan يحلل الشيفرة المصدرية ويرصد الثغرات الأمنية ويستعين بالذكاء الاصطناعي لفحصها."],
"Lab de deux sites reliés par OSPF, chacun protégé par un pare-feu FortiGate, avec serveurs Windows et Port Security sur les switchs.": ["Lab with two sites connected through OSPF, each protected by a FortiGate firewall, with Windows servers and port security on the switches.", "Laboratorio con dos sedes conectadas por OSPF, cada una protegida por un firewall FortiGate, con servidores Windows y Port Security en los switches.", "مختبر من موقعين يربط بينهما OSPF، يحمي كلًا منهما جدار ناري FortiGate، مع خوادم Windows وخاصية Port Security على المبدلات."],
"L'interface Angular communique avec le serveur Spring Boot par une API REST ; les données sont enregistrées dans MySQL.": ["The Angular interface talks to the Spring Boot server through a REST API; data is stored in MySQL.", "La interfaz Angular se comunica con el servidor Spring Boot mediante una API REST; los datos se guardan en MySQL.", "تتواصل واجهة Angular مع خادم Spring Boot عبر REST API، وتُحفظ البيانات في MySQL."],
"Boutique en ligne inspirée d'Amazon : recherche, catégories de produits, panier et commande avec choix du mode de paiement.": ["Online store inspired by Amazon: search, product categories, cart and checkout with a choice of payment method.", "Tienda en línea inspirada en Amazon: búsqueda, categorías de productos, carrito y pedido con elección del método de pago.", "متجر إلكتروني مستوحى من Amazon: بحث وفئات منتجات وسلة مشتريات وطلب مع اختيار طريقة الدفع."],
"Gestion des étudiants : un formulaire pour inscrire un étudiant et une page qui affiche la liste des inscrits.": ["Student management: a form to register a student and a page that lists everyone registered.", "Gestión de estudiantes: un formulario para inscribir a un estudiante y una página que muestra la lista de inscritos.", "تدبير الطلبة: استمارة لتسجيل طالب وصفحة تعرض لائحة المسجلين."],
"Sites personnels d'une page : présentation, projets filtrés par catégorie, compétences et formulaire de contact.": ["One-page personal websites: introduction, projects filtered by category, skills and a contact form.", "Sitios personales de una página: presentación, proyectos filtrados por categoría, competencias y formulario de contacto.", "مواقع شخصية من صفحة واحدة: تقديم ومشاريع مصنفة حسب الفئة ومهارات واستمارة اتصال."],

// Parcours
"J'ai préparé ma licence de mathématiques et commencé mon cycle d'ingénieur sans quitter les Forces Royales Air.": ["I earned my mathematics degree and began my engineering studies while serving in the Royal Moroccan Air Force.", "Obtuve mi licenciatura en matemáticas y empecé mis estudios de ingeniería sin dejar las Fuerzas Reales Aéreas.", "حصلت على الإجازة في الرياضيات وبدأت سلك المهندسين دون أن أغادر القوات الملكية الجوية."],
"En cours": ["In progress", "En curso", "قيد الإنجاز"],
"Doctorat, blockchain et systèmes distribués": ["PhD, blockchain and distributed systems", "Doctorado, blockchain y sistemas distribuidos", "دكتوراه، البلوك تشين والأنظمة الموزعة"],
"Université Ibn Zohr, Agadir": ["Ibn Zohr University, Agadir", "Universidad Ibn Zohr, Agadir", "جامعة ابن زهر، أكادير"],
"Depuis décembre 2025": ["Since December 2025", "Desde diciembre de 2025", "منذ دجنبر 2025"],
"Formation d'analyste SOC en cybersécurité": ["SOC analyst training in cybersecurity", "Formación de analista SOC en ciberseguridad", "تكوين محلل SOC في الأمن السيبراني"],
"IT6 et JobInTech, Agadir": ["IT6 and JobInTech, Agadir", "IT6 y JobInTech, Agadir", "IT6 و JobInTech، أكادير"],
"Surveillance et analyse des événements de sécurité via SIEM, détection des incidents et participation à la réponse aux menaces.": ["Monitoring and analysing security events with a SIEM, detecting incidents and taking part in threat response.", "Supervisión y análisis de eventos de seguridad con SIEM, detección de incidentes y participación en la respuesta a amenazas.", "مراقبة الأحداث الأمنية وتحليلها عبر SIEM، وكشف الحوادث والمشاركة في الاستجابة للتهديدات."],
"Diplôme d'ingénieur d'État, génie logiciel": ["State Engineer degree, software engineering", "Título de ingeniero de Estado, ingeniería de software", "دبلوم مهندس الدولة، هندسة البرمجيات"],
"Universiapolis – Polytechnique, Agadir": ["Universiapolis – Polytechnique, Agadir", "Universiapolis – Polytechnique, Agadir", "Universiapolis – Polytechnique، أكادير"],
"Spécialiste en laboratoire informatique": ["IT laboratory specialist", "Especialista en laboratorio informático", "متخصص في مختبر المعلوميات"],
"État-Major de la Zone Sud, Agadir": ["Southern Zone Headquarters, Agadir", "Estado Mayor de la Zona Sur, Agadir", "قيادة أركان المنطقة الجنوبية، أكادير"],
"Gestion et maintenance des infrastructures réseau et des systèmes.": ["Management and maintenance of network infrastructure and systems.", "Gestión y mantenimiento de infraestructuras de red y sistemas.", "إدارة وصيانة البنية التحتية للشبكات والأنظمة."],
"Licence de mathématiques appliquées": ["Bachelor's degree in applied mathematics", "Licenciatura en matemáticas aplicadas", "الإجازة في الرياضيات التطبيقية"],
"Instructeur des Forces Royales Air": ["Royal Moroccan Air Force instructor", "Instructor de las Fuerzas Reales Aéreas", "مدرب في القوات الملكية الجوية"],
"4 ans": ["4 years", "4 años", "4 سنوات"],
"10 ans": ["10 years", "10 años", "10 سنوات"],
"2 ans": ["2 years", "2 años", "سنتان"],
"Marrakech": ["Marrakech", "Marrakech", "مراكش"],
"Laâyoune": ["Laayoune", "El Aaiún", "العيون"],
"Guelmim": ["Guelmim", "Guelmim", "كلميم"],
"Agadir": ["Agadir", "Agadir", "أكادير"],
"Formation et supervision des équipes militaires.": ["Training and supervision of military teams.", "Formación y supervisión de equipos militares.", "تكوين الفرق العسكرية والإشراف عليها."],
"Stage et formation militaire": ["Military internship and training", "Prácticas y formación militar", "تدريب وتكوين عسكري"],
"École des Forces Royales Air, Marrakech": ["Royal Air Force School, Marrakech", "Escuela de las Fuerzas Reales Aéreas, Marrakech", "مدرسة القوات الملكية الجوية، مراكش"],
"1 mois": ["1 month", "1 mes", "شهر واحد"],
"Diplôme de parachutisme": ["Parachuting diploma", "Diploma de paracaidismo", "دبلوم القفز بالمظلات"],
"Maâmoura, Salé": ["Maamoura, Salé", "Maamora, Salé", "المعمورة، سلا"],
"Permis militaire (1 mois)": ["Military driving licence (1 month)", "Permiso de conducir militar (1 mes)", "رخصة السياقة العسكرية (شهر واحد)"],
"Initiation à la pédagogie (1 mois)": ["Introduction to teaching methods (1 month)", "Iniciación a la pedagogía (1 mes)", "تكوين أولي في البيداغوجيا (شهر واحد)"],
"Bac+4 en sciences techniques": ["Four-year higher education in technical sciences", "Cuatro años de estudios superiores en ciencias técnicas", "باكالوريا + 4 في العلوم التقنية"],
"Écoles Royales Air, Marrakech": ["Royal Air Schools, Marrakech", "Escuelas Reales del Aire, Marrakech", "المدارس الملكية الجوية، مراكش"],
"Baccalauréat en sciences expérimentales": ["Baccalaureate in experimental sciences", "Bachillerato en ciencias experimentales", "باكالوريا في العلوم التجريبية"],
"Lycée Hassan 1er, Tiznit": ["Hassan I High School, Tiznit", "Instituto Hassan I, Tiznit", "ثانوية الحسن الأول، تيزنيت"],
"Formation": ["Training", "Formación", "التكوين"],

// Compétences
"Sécurité": ["Security", "Seguridad", "الأمن"],
"SIEM": ["SIEM", "SIEM", "SIEM"],
"Détection et analyse": ["Detection and analysis", "Detección y análisis", "الكشف والتحليل"],
"Simulation d'attaques": ["Attack simulation", "Simulación de ataques", "محاكاة الهجمات"],
"Référentiel": ["Framework", "Marco de referencia", "الإطار المرجعي"],
"Threat Intelligence": ["Threat intelligence", "Inteligencia de amenazas", "استخبارات التهديدات"],
"Routage et commutation": ["Routing and switching", "Enrutamiento y conmutación", "التوجيه والتبديل"],
"Services réseau": ["Network services", "Servicios de red", "خدمات الشبكة"],
"Pare-feu": ["Firewall", "Cortafuegos", "جدار الحماية"],
"Systèmes": ["Systems", "Sistemas", "الأنظمة"],
"Langages": ["Programming languages", "Lenguajes", "لغات البرمجة"],
"Outils": ["Tools", "Herramientas", "الأدوات"],
"Gestion de projet": ["Project management", "Gestión de proyectos", "إدارة المشاريع"],
"Intégration continue": ["Continuous integration", "Integración continua", "التكامل المستمر"],
"Gestion de versions": ["Version control", "Control de versiones", "إدارة الإصدارات"],
"Conteneurs et cloud": ["Containers and cloud", "Contenedores y nube", "الحاويات والسحابة"],
"Relationnelles": ["Relational", "Relacionales", "علائقية"],
"Modèles": ["Models", "Modelos", "النماذج"],
"Exécution locale": ["Local execution", "Ejecución local", "التشغيل المحلي"],
"API OpenAI": ["OpenAI API", "API de OpenAI", "OpenAI API"],
"Réseaux et systèmes": ["Networks and systems", "Redes y sistemas", "الشبكات والأنظمة"],
"Développement": ["Development", "Desarrollo", "التطوير"],
"DevOps et cloud": ["DevOps and cloud", "DevOps y nube", "DevOps والسحابة"],
"Bases de données": ["Databases", "Bases de datos", "قواعد البيانات"],
"IA appliquée": ["Applied AI", "IA aplicada", "الذكاء الاصطناعي التطبيقي"],
"API OpenAI, Ollama, Claude, DeepSeek": ["OpenAI API, Ollama, Claude, DeepSeek", "API de OpenAI, Ollama, Claude, DeepSeek", "OpenAI API, Ollama, Claude, DeepSeek"],
"Langues": ["Languages", "Idiomas", "اللغات"],
"Arabe": ["Arabic", "Árabe", "العربية"],
"langue maternelle": ["native", "lengua materna", "اللغة الأم"],
"Français": ["French", "Francés", "الفرنسية"],
"Anglais": ["English", "Inglés", "الإنجليزية"],

// Certificats
"18 certificats, chacun avec son justificatif en ligne.": ["18 certificates, each with online proof.", "18 certificados, cada uno con su justificante en línea.", "18 شهادة، لكل منها إثبات على الإنترنت."],
"Cybersécurité et réseaux": ["Cybersecurity and networks", "Ciberseguridad y redes", "الأمن السيبراني والشبكات"],
"Cybersécurité": ["Cybersecurity", "Ciberseguridad", "الأمن السيبراني"],
"Analyste cybersécurité": ["Cybersecurity Analyst", "Analista de ciberseguridad", "محلل الأمن السيبراني"],
"Administration réseau": ["Network administration", "Administración de redes", "إدارة الشبكات"],
"Cloud, DevOps et IA": ["Cloud, DevOps and AI", "Nube, DevOps e IA", "السحابة وDevOps والذكاء الاصطناعي"],
"Git et GitHub pour développeurs": ["Git and GitHub for developers", "Git y GitHub para desarrolladores", "Git و GitHub للمطورين"],
"Kubernetes : déploiement automatisé et gestion d'applications à grande échelle": ["Kubernetes: automated deployment and large-scale application management", "Kubernetes: despliegue automatizado y gestión de aplicaciones a gran escala", "Kubernetes: النشر الآلي وإدارة التطبيقات على نطاق واسع"],
"Développement et données": ["Development and data", "Desarrollo y datos", "التطوير والبيانات"],
"Introduction au Big Data (Spark, Hadoop)": ["Introduction to Big Data (Spark, Hadoop)", "Introducción al Big Data (Spark, Hadoop)", "مدخل إلى البيانات الضخمة (Spark, Hadoop)"],
"Méthodes de travail": ["Working methods", "Métodos de trabajo", "أساليب العمل"],
"Préparation aux entretiens": ["Interview preparation", "Preparación de entrevistas", "التحضير لمقابلات العمل"],
"avril 2026": ["April 2026", "abril 2026", "أبريل 2026"],
"déc. 2025": ["Dec. 2025", "dic. 2025", "دجنبر 2025"],
"oct. 2024": ["Oct. 2024", "oct. 2024", "أكتوبر 2024"],
"mai 2024": ["May 2024", "mayo 2024", "ماي 2024"],
"mars 2024": ["March 2024", "marzo 2024", "مارس 2024"],
"août 2025": ["Aug. 2025", "ag. 2025", "غشت 2025"],
"juil. 2025": ["July 2025", "jul. 2025", "يوليوز 2025"],
"juin 2025": ["June 2025", "jun. 2025", "يونيو 2025"],
"mars 2025": ["March 2025", "marzo 2025", "مارس 2025"],
"déc. 2024": ["Dec. 2024", "dic. 2024", "دجنبر 2024"],
"avril 2024": ["April 2024", "abril 2024", "أبريل 2024"],
"févr. 2025": ["Feb. 2025", "feb. 2025", "فبراير 2025"],

// Contact
"Parlons de votre projet ou de votre équipe": ["Let's talk about your project or your team", "Hablemos de su proyecto o de su equipo", "لنتحدث عن مشروعك أو فريقك"],
"Je suis basé à Agadir. Le plus simple est de m'écrire par e-mail.": ["I am based in Agadir. Email is the easiest way to reach me.", "Vivo en Agadir. Lo más sencillo es escribirme por correo.", "أقيم في أكادير. أسهل طريقة للتواصل معي هي البريد الإلكتروني."],
"M'écrire un e-mail": ["Send me an email", "Escribirme un correo", "راسلني بالبريد الإلكتروني"],
"Envoyer un message": ["Send a message", "Enviar un mensaje", "أرسل رسالة"],
"Voir mon profil": ["View my profile", "Ver mi perfil", "عرض ملفي الشخصي"],
"Voir mes projets de code": ["View my code projects", "Ver mis proyectos de código", "عرض مشاريعي البرمجية"],
"Lire mes réponses": ["Read my answers", "Leer mis respuestas", "قراءة إجاباتي"],

// Articles et conférences
"Articles et conférences": ["Articles and conferences", "Artículos y conferencias", "المقالات والمؤتمرات"],
"Articles scientifiques": ["Scientific articles", "Artículos científicos", "المقالات العلمية"],
"Conférences": ["Conferences", "Conferencias", "المؤتمرات"],
"1re Conférence internationale sur la recherche innovante en systèmes, applications intelligentes et informatique": ["The 1st International Conference on Innovative Research in Systems, Intelligent Applications and Computing", "1.ª Conferencia Internacional sobre Investigación Innovadora en Sistemas, Aplicaciones Inteligentes e Informática", "المؤتمر الدولي الأول حول البحث المبتكر في الأنظمة والتطبيقات الذكية والحوسبة"],
"Agadir et en ligne, 11-12 déc. 2026": ["Agadir and online, Dec. 11-12, 2026", "Agadir y en línea, 11-12 dic. 2026", "أكادير وعن بُعد، 11 و12 دجنبر 2026"],
"À venir.": ["Coming soon.", "Próximamente.", "قريبًا."],

// Cours
"Cours à télécharger": ["Courses to download", "Cursos para descargar", "دروس للتحميل"],
"Mes cours et exercices de mathématiques et d'informatique, en PDF.": ["My mathematics and computer science courses and exercises, in PDF.", "Mis cursos y ejercicios de matemáticas e informática, en PDF.", "دروسي وتماريني في الرياضيات والمعلوميات، بصيغة PDF."],
"Informatique": ["Computer science", "Informática", "المعلوميات"],
"Aucun cours pour le moment.": ["No courses yet.", "Todavía no hay cursos.", "لا توجد دروس حاليًا."],
// Blog
"Blog, Mohamed ZAIN": ["Blog, Mohamed ZAIN", "Blog, Mohamed ZAIN", "المدونة، Mohamed ZAIN"],
"Sujets à venir sur le blog de Mohamed ZAIN : cybersécurité, DevOps, intelligence artificielle et mathématiques.": ["Upcoming topics on Mohamed ZAIN's blog: cybersecurity, DevOps, artificial intelligence and mathematics.", "Próximos temas en el blog de Mohamed ZAIN: ciberseguridad, DevOps, inteligencia artificial y matemáticas.", "مواضيع قادمة في مدونة Mohamed ZAIN: الأمن السيبراني وDevOps والذكاء الاصطناعي والرياضيات."],
"Les articles sont à venir. Voici les sujets que je compte traiter.": ["Articles are on the way. Here are the topics I plan to cover.", "Los artículos llegarán pronto. Estos son los temas que pienso tratar.", "المقالات قادمة. هذه هي المواضيع التي أنوي تناولها."],
"Sujets du blog": ["Blog topics", "Temas del blog", "مواضيع المدونة"],
"Cybersécurité et SOC": ["Cybersecurity and SOC", "Ciberseguridad y SOC", "الأمن السيبراني وSOC"],
"Sécuriser un SIEM : configuration et bonnes pratiques": ["Securing a SIEM: configuration and best practices", "Proteger un SIEM: configuración y buenas prácticas", "تأمين نظام SIEM: الإعداد وأفضل الممارسات"],
"Déployer et sécuriser un SIEM d'entreprise avec Security Onion et Splunk.": ["Deploying and securing an enterprise SIEM with Security Onion and Splunk.", "Desplegar y proteger un SIEM empresarial con Security Onion y Splunk.", "نشر وتأمين نظام SIEM للمؤسسات باستخدام Security Onion و Splunk."],
"Techniques Red Team : exploitation et post-exploitation": ["Red Team techniques: exploitation and post-exploitation", "Técnicas Red Team: explotación y posexplotación", "تقنيات الفريق الأحمر: الاستغلال وما بعد الاستغلال"],
"Les techniques MITRE ATT&CK avec Metasploit et Caldera.": ["MITRE ATT&CK techniques with Metasploit and Caldera.", "Las técnicas MITRE ATT&CK con Metasploit y Caldera.", "تقنيات MITRE ATT&CK باستخدام Metasploit و Caldera."],
"Configuration avancée de FortiGate : VPN et IPS": ["Advanced FortiGate configuration: VPN and IPS", "Configuración avanzada de FortiGate: VPN e IPS", "الإعداد المتقدم لجهاز FortiGate: VPN و IPS"],
"Tunnels VPN IPSec et politiques IPS.": ["IPSec VPN tunnels and IPS policies.", "Túneles VPN IPSec y políticas IPS.", "أنفاق VPN IPSec وسياسات IPS."],
"Détection d'intrusions avec Wireshark et Zeek": ["Intrusion detection with Wireshark and Zeek", "Detección de intrusiones con Wireshark y Zeek", "كشف التسلل باستخدام Wireshark و Zeek"],
"Analyse de trafic et détection d'anomalies avec des outils open source.": ["Traffic analysis and anomaly detection with open source tools.", "Análisis de tráfico y detección de anomalías con herramientas de código abierto.", "تحليل حركة الشبكة وكشف الشذوذ بأدوات مفتوحة المصدر."],
"DevOps et DevSecOps": ["DevOps and DevSecOps", "DevOps y DevSecOps", "DevOps و DevSecOps"],
"Pipeline CI/CD sécurisé avec Jenkins et Docker": ["Secure CI/CD pipeline with Jenkins and Docker", "Pipeline CI/CD seguro con Jenkins y Docker", "خط CI/CD آمن باستخدام Jenkins و Docker"],
"Des tests de sécurité intégrés à chaque étape du développement.": ["Security tests built into every stage of development.", "Pruebas de seguridad integradas en cada etapa del desarrollo.", "اختبارات أمنية مدمجة في كل مرحلة من مراحل التطوير."],
"Orchestration Kubernetes : de la théorie à la production": ["Kubernetes orchestration: from theory to production", "Orquestación con Kubernetes: de la teoría a la producción", "إدارة الحاويات مع Kubernetes: من النظرية إلى الإنتاج"],
"Déployer et gérer des applications à grande échelle avec Kubernetes et Helm.": ["Deploying and managing large-scale applications with Kubernetes and Helm.", "Desplegar y gestionar aplicaciones a gran escala con Kubernetes y Helm.", "نشر وإدارة التطبيقات على نطاق واسع باستخدام Kubernetes و Helm."],
"Infrastructure as Code avec Terraform et Ansible": ["Infrastructure as Code with Terraform and Ansible", "Infraestructura como código con Terraform y Ansible", "البنية التحتية كشيفرة مع Terraform و Ansible"],
"Automatiser l'infrastructure cloud, avec versions et retours arrière.": ["Automating cloud infrastructure, with versioning and rollbacks.", "Automatizar la infraestructura en la nube, con versiones y reversiones.", "أتمتة البنية السحابية مع إدارة الإصدارات والتراجع عنها."],
"Intelligence artificielle": ["Artificial intelligence", "Inteligencia artificial", "الذكاء الاصطناعي"],
"Détection d'anomalies réseau avec le machine learning": ["Network anomaly detection with machine learning", "Detección de anomalías de red con aprendizaje automático", "كشف الشذوذ في الشبكات بالتعلم الآلي"],
"Repérer les comportements anormaux dans le trafic.": ["Spotting abnormal behaviour in traffic.", "Identificar comportamientos anómalos en el tráfico.", "رصد السلوك غير الطبيعي في حركة الشبكة."],
"GPT-4 et Ollama pour l'analyse de vulnérabilités": ["GPT-4 and Ollama for vulnerability analysis", "GPT-4 y Ollama para el análisis de vulnerabilidades", "GPT-4 و Ollama لتحليل الثغرات"],
"Automatiser la recherche de failles de sécurité.": ["Automating the search for security flaws.", "Automatizar la búsqueda de fallos de seguridad.", "أتمتة البحث عن الثغرات الأمنية."],
"Réseaux de neurones pour la classification de malwares": ["Neural networks for malware classification", "Redes neuronales para la clasificación de malware", "الشبكات العصبية لتصنيف البرمجيات الخبيثة"],
"Un CNN pour détecter et classer les logiciels malveillants.": ["A CNN to detect and classify malicious software.", "Una CNN para detectar y clasificar software malicioso.", "شبكة CNN لكشف البرمجيات الخبيثة وتصنيفها."],
"Mathématiques": ["Mathematics", "Matemáticas", "الرياضيات"],
"Algèbre linéaire pour le machine learning": ["Linear algebra for machine learning", "Álgebra lineal para el aprendizaje automático", "الجبر الخطي للتعلم الآلي"],
"Matrices, vecteurs propres et transformations, avec des exemples en Python.": ["Matrices, eigenvectors and transformations, with examples in Python.", "Matrices, vectores propios y transformaciones, con ejemplos en Python.", "المصفوفات والمتجهات الذاتية والتحويلات، مع أمثلة بلغة Python."],
"Calcul différentiel et intégral, niveau licence": ["Differential and integral calculus, undergraduate level", "Cálculo diferencial e integral, nivel universitario", "حساب التفاضل والتكامل، مستوى الإجازة"],
"Limites, dérivées, intégrales et exercices corrigés.": ["Limits, derivatives, integrals and worked exercises.", "Límites, derivadas, integrales y ejercicios resueltos.", "النهايات والمشتقات والتكاملات وتمارين محلولة."],
"Probabilités et statistiques pour la data science": ["Probability and statistics for data science", "Probabilidad y estadística para la ciencia de datos", "الاحتمالات والإحصاء لعلم البيانات"],
"Variables aléatoires, distributions et tests statistiques.": ["Random variables, distributions and statistical tests.", "Variables aleatorias, distribuciones y pruebas estadísticas.", "المتغيرات العشوائية والتوزيعات والاختبارات الإحصائية."],
"Mathématiques du bac : exercices types et méthodes": ["Baccalaureate mathematics: typical exercises and methods", "Matemáticas de bachillerato: ejercicios tipo y métodos", "رياضيات الباكالوريا: تمارين نموذجية وطرائق"],
"Chapitres, méthodes et exercices corrigés.": ["Chapters, methods and worked exercises.", "Capítulos, métodos y ejercicios resueltos.", "الدروس والطرائق وتمارين محلولة."],
};

const LANGUES = ['fr', 'en', 'es', 'ar'];
// Un CV par langue
const CV = { fr: 'CV_MedZain_FR.pdf', en: 'CV_MedZain_EN.pdf', es: 'CV_MedZain_ES.pdf', ar: 'CV_MedZain_AR.pdf' };
let langue = 'fr';

// Traduit un texte français dans la langue active
function t(fr) {
    const ligne = TRADUCTIONS[fr];
    if (langue === 'fr' || !ligne) return fr;
    const texte = ligne[LANGUES.indexOf(langue) - 1];
    // Phrase arabe commençant par un mot latin : marque invisible pour garder le bon ordre
    return /^[A-Za-z]/.test(texte) && /[\u0600-\u06FF]/.test(texte) ? '\u200F' + texte : texte;
}

{
    // Relève une fois les textes français de la page
    const propre = (s) => s.replace(/[ \n\t]+/g, ' ').trim();
    const cibles = [];
    const marcheur = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
    while (marcheur.nextNode()) {
        const n = marcheur.currentNode;
        const brut = n.nodeValue;
        const fr = propre(brut);
        if (!fr || n.parentElement.closest('script, style, #langues')) continue;
        const debut = brut.match(/^[ \n\t]*(: )?/)[0]; // « : » des liens lus par les lecteurs d'écran
        const texte = fr.replace(/^: /, '');
        const fin = brut.match(/[ \n\t]*$/)[0];
        if (TRADUCTIONS[texte]) cibles.push(() => { n.nodeValue = debut + t(texte) + fin; });
        else if (/^Mohamed ZAIN,$/.test(texte)) cibles.push(() => { n.nodeValue = langue === 'ar' ? 'Mohamed ZAIN، ' : 'Mohamed ZAIN, '; });
    }
    for (const el of document.querySelectorAll('[alt], [aria-label], meta[content]')) {
        for (const a of ['alt', 'aria-label', 'content']) {
            const fr = el.getAttribute(a);
            if (fr && TRADUCTIONS[fr]) cibles.push(() => el.setAttribute(a, t(fr)));
        }
    }

    const bouton = document.getElementById('langue');
    const liste = document.getElementById('langues');
    const lienCv = document.getElementById('cv'); // absent de la page blog
    const ouvrir = (oui) => {
        liste.classList.toggle('open', oui);
        bouton.setAttribute('aria-expanded', oui);
    };
    const choisir = (l) => {
        langue = l;
        document.documentElement.lang = l;
        document.getElementById('code-langue').textContent = l.toUpperCase();
        document.getElementById('drapeau').className = 'drapeau ' + l;
        document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
        cibles.forEach((f) => f());
        if (lienCv) lienCv.href = CV[l];
        for (const b of liste.children) b.setAttribute('aria-pressed', b.lang === l);
        document.dispatchEvent(new Event('langue'));
    };
    liste.addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (!b) return;
        choisir(b.lang);
        try { localStorage.setItem('mz-langue', b.lang); } catch (err) { /* stockage bloqué */ }
        ouvrir(false);
        bouton.focus();
    });
    bouton.addEventListener('click', () => {
        ouvrir(!liste.classList.contains('open'));
    });
    // Flèches haut et bas pour parcourir les langues au clavier
    bouton.parentElement.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
        e.preventDefault();
        ouvrir(true);
        const b = [...liste.children];
        const i = b.indexOf(document.activeElement);
        const pas = e.key === 'ArrowDown' ? 1 : -1;
        b[i < 0 ? LANGUES.indexOf(langue) : (i + pas + b.length) % b.length].focus();
    });
    document.addEventListener('click', (e) => { if (!e.target.closest('.lang')) ouvrir(false); });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && liste.classList.contains('open')) { ouvrir(false); bouton.focus(); }
    });

    // Un lien du type index.html?lang=en ouvre directement la bonne langue
    let depart = new URLSearchParams(location.search).get('lang');
    try { depart = depart || localStorage.getItem('mz-langue'); } catch (e) { /* stockage bloqué */ }
    choisir(LANGUES.includes(depart) ? depart : 'fr');
}
