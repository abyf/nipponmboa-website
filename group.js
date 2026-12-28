/* ============================================================
   NipponMboa Group — shared i18n + routing for the new arms
   (group hub, foundation, startup, training).
   Self-contained: does NOT depend on script.js. All DOM hooks
   are null-guarded so a single file can serve every new page.
   Consulting keeps its own script.js untouched.
   ============================================================ */

const groupI18n = {
  /* ---------------------------------------------------------- FR */
  fr: {
    /* shared nav / footer */
    nav_home: "Accueil",
    nav_consulting: "Consulting",
    nav_foundation: "Fondation",
    nav_startup: "Startups",
    nav_training: "Formation Pro",
    nav_academy: "Académie de Langues ↗",
    nav_group: "← NipponMboa",
    footer_tagline: "Un pont entre deux mondes — Nippon &amp; Mboa.",
    footer_copy: "© 2025 NipponMboa. Tous droits réservés.",
    footer_group: "Le Groupe",
    cta_contact: "Contact",
    contact_title: "Contactez-nous",
    contact_subtitle: "Une plateforme dédiée aux échanges Cameroun–Japon et au-delà",
    contact_email_label: "Email",
    contact_phone_label: "Téléphone",
    contact_phone_value: "+237 622-549-642 | +81 70-4175-2538",
    contact_pobox_label: "Boîte Postale",
    contact_pobox_value: "B.P. 1190",
    contact_location_label: "Localisation",
    contact_location_value: "Yaoundé 4, Rue 4.409, Maetur Nkomo — Antenne Orange, Cameroun",
    contact_facebook_label: "Facebook",

    /* ---------- GROUP HUB ---------- */
    hub_title: "NipponMboa",
    hub_hero_title: "Un pont entre deux mondes",
    hub_hero_name: "CENTRE D'INNOVATION NIPPONMBOA",
    hub_hero_slogan: "La qualité japonaise chez nous",
    hub_hero_sub: "Nippon &amp; Mboa — le Japon et le « chez-nous » camerounais. NipponMboa relie l'expertise mondiale aux besoins concrets des communautés, et transforme les idées en impact tangible.",
    hub_hero_badge: "Faciliter. つなぐ. Succeed.",
    hub_hero_cta1: "Découvrir le groupe",
    hub_hero_cta2: "Nous contacter",

    /* News & Events */
    news_title: "Actualités & Événements",
    news_subtitle: "Restez informés de nos dernières nouvelles et événements à venir",
    news_1_title: "Nouveau Partenariat Stratégique",
    news_1_desc: "NipponMboa Consulting a signé des partenariats avec des structures japonaises afin de faciliter les échanges commerciaux et technologiques, et de promouvoir l'entrepreneuriat, la carrière et la formation des ingénieurs entre le Cameroun et le Japon.",
    news_1_date: "Mars 2025",
    news_2_title: "Formation Japonais en Ligne — Premier Batch Décembre 2026",
    news_2_desc: `<p>Formation disponible en ligne, avec accès gratuit à notre Académie de langues pour l'auto-apprentissage.</p>
    <ul class="slide-bullet-list">
      <li>Cours en ligne en direct avec un professeur professionnel : 3x/semaine, 52 semaines, 210 heures.</li>
      <li>Système d'auto-apprentissage guidé quotidien : 30 min/jour, 52 semaines, 190 heures.</li>
      <li>Total : 400 heures/an d'immersion structurée en japonais.</li>
    </ul>
    <p>Parcours réels pour étudier et travailler au Japon. Tout depuis votre écran. À votre rythme.</p>
    <p>Inscriptions en continu — premier batch en décembre 2026.<br>BATCH DÉCEMBRE 2026 — SEULEMENT 6 PLACES RESTANTES.</p>
    <p><strong>C'est pour VOUS si :</strong></p>
    <ul class="slide-bullet-list">
      <li>Vous avez zéro japonais — et c'est parfaitement bien</li>
      <li>Vous avez accès à Internet et un PC</li>
      <li>Vous avez la motivation d'investir en vous-même</li>
    </ul>`,
    news_2_date: "Décembre 2026",
    news_3_title: "SÉANCES GRATUITES : Club de Japonais & Club d'Anglais — 23 et 30 janvier 2027",
    news_3_desc: `<p><strong>Samedi 23 et 30 janvier 2027</strong><br>Gratuit, en présentiel, ouvert à tous</p>
    <ul class="slide-bullet-list">
      <li><strong>Japonais pour étudier et faire carrière au Japon :</strong> 13h00 – 15h00. Séance de découverte pour débutants, en présentiel.</li>
      <li><strong>Club d'anglais (Parlez. Osez. Brillez !) :</strong> 10h00 – 12h00. Pratiquez l'oral dans une ambiance conviviale.</li>
    </ul>
    <p>Lieu : Maetur Nkomo, Yaoundé 4, Rue 4.409. Inscription via le QR code du flyer, par e-mail à nipponmboa@gmail.com ou au +237 696 311 555.</p>`,
    news_3_date: "23 & 30 Janvier 2027",
    news_4_title: "Académie de Langues NipponMboa",
    news_4_desc: "NipponMboa a lancé son Académie de langues (https://languageacademy.nipponmboa.com), proposant des cours en autonomie en japonais, français et anglais aux apprenants intéressés à travers le monde. L'académie est gratuite et constitue une ressource complémentaire pour les apprenants inscrits à des programmes de longue durée, en présentiel ou en ligne.",
    news_4_date: "Janvier 2027",

    hub_story_title: "Qui est NipponMboa ?",
    hub_story_subtitle: "Une famille d'entités au service d'un même pont",
    hub_story_p1: "« Nipponmboa » unit deux mondes : « Nippon » (le Japon) et « Mboa » (le pays, le « chez-nous » camerounais). Plus qu'un nom, c'est une promesse : être un pont vivant entre les deux nations, et plus largement entre l'expertise disponible partout dans le monde et les besoins concrets des communautés locales.",
    hub_story_p2: "Pour tenir cette promesse, NipponMboa réunit un pôle de conseil (Consulting), une fondation à but non lucratif, des startups, une formation professionnelle et une académie de langues — afin que les bonnes idées passent rapidement de la vision à l'impact tangible. Au cœur de tout : le transfert de technologies et de savoir-faire.",

    hub_entities_title: "Nos 5 entités",
    hub_entities_subtitle: "Chaque entité porte une mission distincte, au service du même pont Cameroun–Japon et du monde.",

    ent_consulting_title: "Consulting",
    ent_consulting_desc: "Pont business &amp; technologique : mise en relation B2B, transfert de technologie, formation linguistique et carrière, culture, solutions IT et commerce bilatéral entre le Cameroun et le Japon.",
    ent_consulting_link: "Explorer le Consulting →",

    ent_foundation_title: "Fondation",
    ent_foundation_desc: "Association apolitique à but non lucratif : partage et transfert de compétences et de technologies au bénéfice prioritaire des populations et zones défavorisées du Cameroun. « Empowering Every Human Future ».",
    ent_foundation_link: "Découvrir la Fondation →",

    ent_startup_title: "Startups",
    ent_startup_desc: "Les ventures que NipponMboa incube et développe pour répondre à des besoins vitaux — à commencer par un projet pilote de biogaz. Innovation concrète, ancrée dans le terrain.",
    ent_startup_link: "Voir les ventures →",

    ent_training_title: "Formation Professionnelle",
    ent_training_desc: "Formation professionnelle aux métiers du BTP — plomberie et électrotechnique — pour doter les jeunes de compétences pratiques et employables. Bientôt disponible.",
    ent_training_link: "En savoir plus →",

    ent_academy_title: "Académie de Langues",
    ent_academy_desc: "Apprentissage du japonais, du français et de l'anglais, en ligne et en présentiel, avec auto-apprentissage guidé. Plateforme dédiée déjà en ligne.",
    ent_academy_link: "Visiter l'Académie ↗",

    /* ---------- FOUNDATION ---------- */
    f_title: "NipponMboa Foundation",
    f_hero_title: "Empowering Every Human Future",
    f_hero_sub: "Une association à but non lucratif qui transforme l'expertise en opportunité. Nous rassemblons les savoirs et savoir-faire là où ils existent — au Japon d'abord, puis partout dans le monde — et les portons, avec le même soin, vers les communautés qui en ont le plus besoin.",
    f_hero_cta1: "Notre mission",
    f_hero_cta2: "Faire un don",

    f_nav_mission: "Notre mission",
    f_nav_governance: "Gouvernance",
    f_nav_blog: "Blog",
    f_nav_donate: "Faire un don",

    f_mission_title: "Notre mission",
    f_mission_subtitle: "Partager le savoir, transformer des vies",
    f_mission_intro: "À la Fondation NipponMboa, nous croyons que le savoir ne devrait connaître aucune frontière. Nous partageons et transférons les compétences, les technologies et les connaissances qui transforment des vies — des langues à la culture, jusqu'aux outils du progrès — en les portant vers les populations et les régions du Cameroun qui en ont le plus besoin. Nous unissons l'expertise du monde entier, avec le Japon au premier plan, et les talents remarquables qui émergent au sein même du Cameroun.",

    f_gov_title: "Gouvernance",
    f_gov_subtitle: "Une association transparente et structurée",
    f_gov_text: "La Fondation est administrée par une Assemblée Générale souveraine et un Conseil d'Administration (Bureau exécutif).",
    f_board_title: "Le Bureau",
    f_board_subtitle: "Les membres du Conseil d'Administration",
    f_role_president: "Présidente",
    f_role_vp: "Vice-Président",
    f_role_sg: "Secrétaire Général",
    f_role_treasurer: "Trésorier",
    f_name_president: "Omoko Brigitte",
    f_name_vp: "ABEME Freddy",
    f_name_sg: "Bikolene Wilfried",
    f_name_treasurer: "Mengue Cydric",

    f_blog_title: "Blog",
    f_blog_subtitle: "Nos activités à venir et déjà réalisées",
    f_blog_soon_title: "Activités &amp; actualités — bientôt",
    f_blog_soon_text: "Nous préparons le récit de nos actions sur le terrain : formations, ateliers et initiatives à venir et déjà menées. En attendant, suivez-nous sur Facebook pour nos dernières nouvelles.",
    f_blog_follow: "Nous suivre sur Facebook",

    f_donate_title: "Faire un don",
    f_donate_text: "Votre soutien permet de porter le savoir et les technologies vitales vers ceux qui en ont le plus besoin. Pour contribuer, devenir partenaire ou faire un don, contactez-nous — nous vous guiderons avec plaisir.",
    f_donate_btn: "Nous contacter pour contribuer",

    f_contact_title: "Nous contacter",
    f_contact_subtitle: "Une Fondation au service des communautés du Cameroun",

    /* ---------- STARTUP ---------- */
    s_title: "NipponMboa Startups",
    s_hero_title: "Des ventures nées pour résoudre des besoins vitaux",
    s_hero_sub: "NipponMboa incube et développe des startups qui transforment les défis en opportunités, en s'appuyant sur les ressources déjà à portée de main. Innovation concrète, ancrée dans le terrain camerounais.",
    s_hero_cta1: "Découvrir nos ventures",
    s_hero_cta2: "Proposer un projet",
    s_hero_badge: "De la vision à l'impact tangible",

    s_intro_title: "Notre approche des ventures",
    s_intro_subtitle: "Transformer les défis en opportunités",
    s_intro_text: "Chaque venture NipponMboa part d'un besoin réel observé sur le terrain, puis mobilise la technologie et le savoir-faire — locaux et internationaux — pour y répondre durablement. Nous commençons modestement, testons en conditions réelles, puis développons ce qui fonctionne.",

    s_ventures_title: "Nos ventures",
    s_ventures_subtitle: "Un portefeuille en croissance, à commencer par le biogaz",
    s_biogas_tag: "Projet pilote",
    s_biogas_title: "Biogas Pilot",
    s_biogas_desc: "Un projet pilote de biogaz transformant les déchets organiques en énergie propre et en fertilisant — une réponse concrète aux besoins énergétiques et agricoles des communautés camerounaises. Première venture du portefeuille NipponMboa.",
    s_biogas_f1: "Énergie propre à partir de déchets organiques",
    s_biogas_f2: "Réduction de la dépendance au bois et au gaz importé",
    s_biogas_f3: "Fertilisant naturel pour l'agriculture locale",
    s_biogas_status: "Statut : pilote en cours",

    s_soon_tag: "Bientôt",
    s_soon_title: "D'autres ventures à venir",
    s_soon_desc: "NipponMboa prépare de nouvelles ventures dans l'énergie, l'agritech et les technologies numériques. Vous avez un projet ou une idée ? Parlons-en.",

    s_cta_title: "Un projet à construire ensemble ?",
    s_cta_text: "Entrepreneurs, investisseurs, partenaires techniques : NipponMboa accueille les idées qui créent de l'impact.",
    s_cta_btn: "Proposer un projet",

    /* ---------- TRAINING ---------- */
    t_title: "NipponMboa — Formation Professionnelle",
    t_hero_title: "Des compétences pratiques pour des métiers d'avenir",
    t_hero_sub: "Formation professionnelle aux métiers du BTP — plomberie et électrotechnique. Nous dotons les jeunes de compétences concrètes, employables et ancrées dans les besoins du marché.",
    t_hero_cta1: "Les filières",
    t_hero_cta2: "S'informer",
    t_hero_badge: "Bientôt disponible",

    t_intro_title: "Pourquoi la formation BTP ?",
    t_intro_subtitle: "Des métiers essentiels, une demande constante",
    t_intro_text: "Les métiers du bâtiment et des travaux publics (BTP) offrent des débouchés concrets et durables. NipponMboa lance une formation professionnelle axée sur la pratique, pour former des techniciens qualifiés, immédiatement opérationnels et recherchés sur le marché camerounais.",

    t_fields_title: "Nos filières",
    t_fields_subtitle: "Cinq filières pour commencer : BTP et technologies numériques",
    t_f1_title: "Plomberie",
    t_f1_desc: "Installation, maintenance et réparation des réseaux d'eau et sanitaires. Lecture de plans, soudure, mise aux normes et dépannage pour le résidentiel et le tertiaire.",
    t_f2_title: "Électrotechnique",
    t_f2_desc: "Installation et maintenance des systèmes électriques : câblage, tableaux, sécurité, dépannage et mise aux normes pour bâtiments résidentiels et professionnels.",
    t_f3_title: "Développement web",
    t_f3_desc: "Conception et développement de sites et d'applications web : HTML, CSS, JavaScript, bases de données et mise en ligne, à travers des projets concrets.",
    t_f4_title: "Développement d'applications mobiles (Flutter / React Native)",
    t_f4_desc: "Création d'applications mobiles multiplateformes pour Android et iOS avec Flutter et React Native : interfaces, logique applicative, connexion aux services en ligne et publication.",
    t_f5_title: "Techniciens et ingénieurs des centres de données",
    t_f5_desc: "Installation, exploitation et maintenance des serveurs, réseaux, alimentation et refroidissement des centres de données, selon les standards de l'industrie.",

    t_approach_title: "Notre approche pédagogique",
    t_approach_subtitle: "La pratique au cœur de la formation, inspirée de l'innovation, de la qualité et de l'excellence japonaises",
    t_a1_title: "Apprentissage par la pratique",
    t_a1_desc: "Ateliers et mises en situation réelles pour maîtriser les gestes du métier.",
    t_a2_title: "Formateurs expérimentés",
    t_a2_desc: "Encadrement par des professionnels du terrain, locaux et internationaux.",
    t_a3_title: "Employabilité",
    t_a3_desc: "Des compétences directement alignées sur les besoins du marché de l'emploi.",
    t_a4_title: "L'esprit japonais : innovation, qualité, excellence",
    t_a4_desc: "Une formation façonnée par la culture japonaise du travail bien fait : rigueur, souci du détail, amélioration continue (kaizen) et innovation au service de la qualité.",

    t_cta_title: "Intéressé par nos formations ?",
    t_cta_text: "Inscrivez-vous à notre liste d'information pour être prévenu dès l'ouverture des inscriptions.",
    t_cta_btn: "Me tenir informé",
  },

  /* ---------------------------------------------------------- EN */
  en: {
    nav_home: "Home",
    nav_consulting: "Consulting",
    nav_foundation: "Foundation",
    nav_startup: "Startups",
    nav_training: "Pro Training",
    nav_academy: "Language Academy ↗",
    nav_group: "← NipponMboa",
    footer_tagline: "A bridge between two worlds — Nippon &amp; Mboa.",
    footer_copy: "© 2025 NipponMboa. All rights reserved.",
    footer_group: "The Group",
    cta_contact: "Contact",
    contact_title: "Contact us",
    contact_subtitle: "A platform dedicated to Cameroon–Japan exchanges and beyond",
    contact_email_label: "Email",
    contact_phone_label: "Phone",
    contact_phone_value: "+237 622-549-642 | +81 70-4175-2538",
    contact_pobox_label: "P.O. Box",
    contact_pobox_value: "P.O. Box 1190",
    contact_location_label: "Location",
    contact_location_value: "Yaoundé 4, Rue 4.409, Maetur Nkomo — Antenne Orange, Cameroon",
    contact_facebook_label: "Facebook",

    hub_title: "NipponMboa",
    hub_hero_title: "A bridge between two worlds",
    hub_hero_name: "NIPPONMBOA INNOVATION CENTER",
    hub_hero_slogan: "Japanese quality, right here at home",
    hub_hero_sub: "Nippon &amp; Mboa — Japan and the Cameroonian sense of “home.” NipponMboa connects global expertise to the real needs of communities, turning ideas into tangible impact.",
    hub_hero_badge: "Facilitate. つなぐ. Succeed.",
    hub_hero_cta1: "Explore the group",
    hub_hero_cta2: "Contact us",

    /* News & Events */
    news_title: "News & Events",
    news_subtitle: "Stay informed about our latest news and upcoming events",
    news_1_title: "New Strategic Partnership",
    news_1_desc: "NipponMboa Consulting has signed partnerships with Japanese organizations to facilitate trade and technological exchanges, and to promote entrepreneurship, careers and engineer training between Cameroon and Japan.",
    news_1_date: "March 2025",
    news_2_title: "Online Japanese Training — First Batch December 2026",
    news_2_desc: `<p>Online training available with free access to our Language Academy for self-learning.</p>
    <ul class="slide-bullet-list">
      <li>Live online classes with a professional teacher: 3x/week, 52 weeks, 210 hours.</li>
      <li>Guided daily self-learning system: 30 min/day, 52 weeks, 190 hours.</li>
      <li>Total: 400 hours/year of structured Japanese immersion.</li>
    </ul>
    <p>Real pathways to study and work in Japan. All from your screen. At your own pace.</p>
    <p>Continuous enrollment — first batch in December 2026.<br>DECEMBER 2026 BATCH — ONLY 6 SEATS LEFT.</p>
    <p><strong>This is for YOU if:</strong></p>
    <ul class="slide-bullet-list">
      <li>You have zero Japanese — and that's perfectly fine</li>
      <li>You have access to the internet and a PC</li>
      <li>You have the motivation to invest in yourself</li>
    </ul>`,
    news_2_date: "December 2026",
    news_3_title: "FREE SESSIONS: Japanese Club & English Club — January 23 and 30, 2027",
    news_3_desc: `<p><strong>Saturdays, January 23 and 30, 2027</strong><br>Free, in person, open to everyone</p>
    <ul class="slide-bullet-list">
      <li><strong>Japanese to study and build a career in Japan:</strong> 1:00 PM – 3:00 PM. Discovery session for beginners, in person.</li>
      <li><strong>English Club (Speak. Dare. Shine!):</strong> 10:00 AM – 12:00 PM. Practice speaking in a friendly setting.</li>
    </ul>
    <p>Venue: Maetur Nkomo, Yaoundé 4, Rue 4.409. Register with the QR code on the flyer, by email at nipponmboa@gmail.com or at +237 696 311 555.</p>`,
    news_3_date: "Jan 23 & 30, 2027",
    news_4_title: "NipponMboa Language Academy",
    news_4_desc: "NipponMboa has launched its Language Academy (https://languageacademy.nipponmboa.com), offering self-paced courses in Japanese, French, and English to interested learners worldwide. The academy is free and serves as a complementary resource for learners enrolled in long-term programs, whether in-person or online.",
    news_4_date: "January 2027",

    hub_story_title: "Who is NipponMboa?",
    hub_story_subtitle: "A family of entities serving one bridge",
    hub_story_p1: "“Nipponmboa” unites two worlds: “Nippon” (Japan) and “Mboa,” which in Cameroon means “home,” “our place.” More than a name, it is a promise: to be a living bridge between the two nations, and more broadly between expertise available anywhere in the world and the concrete needs of local communities.",
    hub_story_p2: "To honour that promise, NipponMboa brings together a consulting arm, a non-profit foundation, startups, professional training and a language academy — so that good ideas move swiftly from vision to tangible impact. At the heart of everything: the transfer of technology and know-how.",

    hub_entities_title: "Our 5 entities",
    hub_entities_subtitle: "Each entity carries a distinct mission, serving the same bridge between Cameroon, Japan and the world.",

    ent_consulting_title: "Consulting",
    ent_consulting_desc: "Business &amp; technology bridge: B2B matchmaking, technology transfer, language &amp; career training, culture, IT solutions and bilateral trade between Cameroon and Japan.",
    ent_consulting_link: "Explore Consulting →",

    ent_foundation_title: "Foundation",
    ent_foundation_desc: "Apolitical, non-profit association: sharing and transfer of skills and technologies for the priority benefit of disadvantaged populations and areas of Cameroon. “Empowering Every Human Future.”",
    ent_foundation_link: "Discover the Foundation →",

    ent_startup_title: "Startups",
    ent_startup_desc: "Ventures that NipponMboa incubates and grows to meet vital needs — starting with a biogas pilot project. Concrete, field-rooted innovation.",
    ent_startup_link: "See the ventures →",

    ent_training_title: "Professional Training",
    ent_training_desc: "Vocational training in construction trades — plumbing and electro-technics — equipping young people with practical, employable skills. Coming soon.",
    ent_training_link: "Learn more →",

    ent_academy_title: "Language Academy",
    ent_academy_desc: "Learning Japanese, French and English, online and in person, with guided self-study. Dedicated platform already live.",
    ent_academy_link: "Visit the Academy ↗",

    f_title: "NipponMboa Foundation",
    f_hero_title: "Empowering Every Human Future",
    f_hero_sub: "A non-profit association turning expertise into opportunity. We gather knowledge and know-how wherever they live — in Japan first, and across the world — and carry them, with equal care, to the communities that need them most.",
    f_hero_cta1: "Our mission",
    f_hero_cta2: "Donate",

    f_nav_mission: "Our mission",
    f_nav_governance: "Governance",
    f_nav_blog: "Blog",
    f_nav_donate: "Donate",

    f_mission_title: "Our mission",
    f_mission_subtitle: "Sharing knowledge, changing lives",
    f_mission_intro: "At the NipponMboa Foundation, we believe knowledge should know no borders. We share and transfer the skills, technologies, and understanding that transform lives—from languages to culture to the tools of progress—carrying them to the people and regions of Cameroon who need them most. We unite the world's expertise, with Japan at the forefront, and the brilliant talent rising within Cameroon itself.",

    f_gov_title: "Governance",
    f_gov_subtitle: "A transparent, structured association",
    f_gov_text: "The Foundation is governed by a sovereign General Assembly and a Board (executive bureau).",
    f_board_title: "The Board",
    f_board_subtitle: "Members of the executive bureau",
    f_role_president: "President",
    f_role_vp: "Vice-President",
    f_role_sg: "General Secretary",
    f_role_treasurer: "Treasurer",
    f_name_president: "Omoko Brigitte",
    f_name_vp: "ABEME Freddy",
    f_name_sg: "Bikolene Wilfried",
    f_name_treasurer: "Mengue Cydric",

    f_blog_title: "Blog",
    f_blog_subtitle: "Our upcoming and completed activities",
    f_blog_soon_title: "Activities &amp; updates — coming soon",
    f_blog_soon_text: "We are preparing the story of our work on the ground: trainings, workshops and initiatives both upcoming and already carried out. In the meantime, follow us on Facebook for our latest news.",
    f_blog_follow: "Follow us on Facebook",

    f_donate_title: "Donate",
    f_donate_text: "Your support helps carry knowledge and vital technologies to those who need them most. To contribute, become a partner or make a donation, get in touch — we'll gladly guide you.",
    f_donate_btn: "Contact us to contribute",

    f_contact_title: "Contact us",
    f_contact_subtitle: "A Foundation serving the communities of Cameroon",

    s_title: "NipponMboa Startups",
    s_hero_title: "Ventures born to solve vital needs",
    s_hero_sub: "NipponMboa incubates and grows startups that turn challenges into opportunities, using the resources already within reach. Concrete innovation, rooted in the Cameroonian field.",
    s_hero_cta1: "Discover our ventures",
    s_hero_cta2: "Propose a project",
    s_hero_badge: "From vision to tangible impact",

    s_intro_title: "Our approach to ventures",
    s_intro_subtitle: "Turning challenges into opportunities",
    s_intro_text: "Every NipponMboa venture starts from a real need observed in the field, then mobilises technology and know-how — local and international — to address it durably. We start small, test in real conditions, then scale what works.",

    s_ventures_title: "Our ventures",
    s_ventures_subtitle: "A growing portfolio, starting with biogas",
    s_biogas_tag: "Pilot project",
    s_biogas_title: "Biogas Pilot",
    s_biogas_desc: "A biogas pilot project turning organic waste into clean energy and fertiliser — a concrete answer to the energy and agricultural needs of Cameroonian communities. The first venture in the NipponMboa portfolio.",
    s_biogas_f1: "Clean energy from organic waste",
    s_biogas_f2: "Reduced reliance on firewood and imported gas",
    s_biogas_f3: "Natural fertiliser for local agriculture",
    s_biogas_status: "Status: pilot in progress",

    s_soon_tag: "Soon",
    s_soon_title: "More ventures ahead",
    s_soon_desc: "NipponMboa is preparing new ventures in energy, agritech and digital technologies. Have a project or an idea? Let's talk.",

    s_cta_title: "A project to build together?",
    s_cta_text: "Entrepreneurs, investors, technical partners: NipponMboa welcomes ideas that create impact.",
    s_cta_btn: "Propose a project",

    t_title: "NipponMboa — Professional Training",
    t_hero_title: "Practical skills for future-proof trades",
    t_hero_sub: "Vocational training in construction trades — plumbing and electro-technics. We equip young people with concrete, employable skills rooted in market needs.",
    t_hero_cta1: "The programs",
    t_hero_cta2: "Get informed",
    t_hero_badge: "Coming soon",

    t_intro_title: "Why construction-trade training?",
    t_intro_subtitle: "Essential trades, constant demand",
    t_intro_text: "Construction and public-works trades offer concrete, lasting opportunities. NipponMboa is launching a hands-on vocational training to produce qualified technicians who are immediately operational and sought-after on the Cameroonian market.",

    t_fields_title: "Our programs",
    t_fields_subtitle: "Five programs to start: construction trades and digital technology",
    t_f1_title: "Plumbing",
    t_f1_desc: "Installation, maintenance and repair of water and sanitary networks. Blueprint reading, welding, compliance and troubleshooting for residential and commercial settings.",
    t_f2_title: "Electro-technics",
    t_f2_desc: "Installation and maintenance of electrical systems: wiring, panels, safety, troubleshooting and compliance for residential and professional buildings.",
    t_f3_title: "Web development",
    t_f3_desc: "Design and development of websites and web applications: HTML, CSS, JavaScript, databases and deployment, through real projects.",
    t_f4_title: "Mobile app development (Flutter / React Native)",
    t_f4_desc: "Building cross-platform mobile apps for Android and iOS with Flutter and React Native: interfaces, app logic, connection to online services and publishing.",
    t_f5_title: "Data center technicians and engineers",
    t_f5_desc: "Installation, operation and maintenance of servers, networking, power and cooling in data centers, to industry standards.",

    t_approach_title: "Our teaching approach",
    t_approach_subtitle: "Practice at the heart of training, shaped by Japanese innovation, quality and excellence",
    t_a1_title: "Learning by doing",
    t_a1_desc: "Workshops and real-world scenarios to master the gestures of the trade.",
    t_a2_title: "Experienced trainers",
    t_a2_desc: "Guidance from field professionals, local and international.",
    t_a3_title: "Employability",
    t_a3_desc: "Skills directly aligned with the needs of the job market.",
    t_a4_title: "The Japanese spirit: innovation, quality, excellence",
    t_a4_desc: "Training shaped by the Japanese culture of doing things right: rigor, attention to detail, continuous improvement (kaizen) and innovation in the service of quality.",

    t_cta_title: "Interested in our training?",
    t_cta_text: "Join our information list to be notified as soon as enrolment opens.",
    t_cta_btn: "Keep me informed",
  },

  /* ---------------------------------------------------------- JA */
  ja: {
    nav_home: "ホーム",
    nav_consulting: "コンサルティング",
    nav_foundation: "財団",
    nav_startup: "スタートアップ",
    nav_training: "職業訓練",
    nav_academy: "ランゲージアカデミー ↗",
    nav_group: "← NipponMboa",
    footer_tagline: "二つの世界をつなぐ架け橋 — Nippon &amp; Mboa。",
    footer_copy: "© 2025 NipponMboa. All rights reserved.",
    footer_group: "グループ",
    cta_contact: "お問い合わせ",
    contact_title: "お問い合わせ",
    contact_subtitle: "カメルーンと日本、そして世界をつなぐプラットフォーム",
    contact_email_label: "メール",
    contact_phone_label: "電話",
    contact_phone_value: "+237 622-549-642 | +81 70-4175-2538",
    contact_pobox_label: "私書箱",
    contact_pobox_value: "私書箱 1190",
    contact_location_label: "所在地",
    contact_location_value: "ヤウンデ第4区、Rue 4.409、Maetur Nkomo — Antenne Orange、カメルーン",
    contact_facebook_label: "Facebook",

    hub_title: "NipponMboa",
    hub_hero_title: "二つの世界をつなぐ架け橋",
    hub_hero_name: "ニッポンムボア・イノベーションセンター",
    hub_hero_slogan: "日本品質を、私たちの身近に",
    hub_hero_sub: "Nippon（日本）と Mboa（カメルーンの「故郷」）。NipponMboa は世界の専門知識を地域の具体的なニーズへとつなぎ、アイデアを確かな成果に変えます。",
    hub_hero_badge: "Facilitate. つなぐ. Succeed.",
    hub_hero_cta1: "グループを見る",
    hub_hero_cta2: "お問い合わせ",

    /* News & Events */
    news_title: "ニュース＆イベント",
    news_subtitle: "最新ニュースと今後のイベント情報をお届けします",
    news_1_title: "新戦略的パートナーシップ",
    news_1_desc: "NipponMboaコンサルティングは、カメルーンと日本間の貿易・技術交流を促進し、起業家精神、キャリア、エンジニア育成を推進するため、日本の組織とのパートナーシップを締結しました。",
    news_1_date: "2025年3月",
    news_2_title: "オンライン日本語研修 — 第1期 2026年12月",
    news_2_desc: `<p>自習用言語アカデミーへの無料アクセス付きオンライン研修。</p>
    <ul class="slide-bullet-list">
      <li>プロの教師によるライブオンライン授業：週3回、52週間、210時間。</li>
      <li>毎日のガイド付き自習システム：30分/日、52週間、190時間。</li>
      <li>合計：年間400時間の構造化された日本語イマージョン。</li>
    </ul>
    <p>日本での留学・就職への実際の道筋。すべて画面から。自分のペースで。</p>
    <p>随時受付中 — 第1期は2026年12月開始。<br>2026年12月バッチ — 残り6席のみ。</p>
    <p><strong>こんな方におすすめ：</strong></p>
    <ul class="slide-bullet-list">
      <li>日本語ゼロ — それで全く問題ありません</li>
      <li>インターネットとPCをお持ちの方</li>
      <li>自己投資する意欲のある方</li>
    </ul>`,
    news_2_date: "2026年12月",
    news_3_title: "無料体験セッション：日本語クラブ＆英語クラブ — 2027年1月23日・30日",
    news_3_desc: `<p><strong>2027年1月23日（土）・30日（土）</strong><br>無料・対面開催・どなたでも参加できます</p>
    <ul class="slide-bullet-list">
      <li><strong>日本で学び、働くための日本語：</strong>13:00 – 15:00。初心者向けの体験セッション（対面）。</li>
      <li><strong>英語クラブ（Speak. Dare. Shine!）：</strong>10:00 – 12:00。和やかな雰囲気で会話を練習します。</li>
    </ul>
    <p>会場：Maetur Nkomo, Yaoundé 4, Rue 4.409。チラシのQRコード、nipponmboa@gmail.com、または +237 696 311 555 からお申し込みください。</p>`,
    news_3_date: "2027年1月23日・30日",
    news_4_title: "NipponMboa言語アカデミー",
    news_4_desc: "NipponMboaは言語アカデミー（https://languageacademy.nipponmboa.com）を開設し、世界中の学習者に日本語、フランス語、英語の自習コースを提供しています。アカデミーは無料で、対面またはオンラインの長期プログラムに登録している学習者のための補完的なリソースとして機能します。",
    news_4_date: "2027年1月",

    hub_story_title: "NipponMboa とは？",
    hub_story_subtitle: "一つの架け橋のために集う事業体の家族",
    hub_story_p1: "「Nipponmboa」は二つの世界を結びます。「Nippon」（日本）と「Mboa」（カメルーンで「故郷」「私たちの場所」を意味する言葉）。それは名前以上に、二国間の、そして世界中の専門知識と地域の具体的なニーズとをつなぐ、生きた架け橋であるという約束です。",
    hub_story_p2: "その約束を果たすため、NipponMboa はコンサルティング部門、非営利財団、スタートアップ、職業訓練、ランゲージアカデミーを束ね、良いアイデアを素早く成果へと導きます。すべての中心にあるのは、技術とノウハウの移転です。",

    hub_entities_title: "5つの事業体",
    hub_entities_subtitle: "各事業体は、カメルーン・日本・世界をつなぐ同じ架け橋のために、それぞれ固有の使命を担います。",

    ent_consulting_title: "コンサルティング",
    ent_consulting_desc: "ビジネス＆技術の架け橋：B2Bマッチング、技術移転、語学・キャリア研修、文化、ITソリューション、カメルーンと日本の二国間貿易。",
    ent_consulting_link: "コンサルティングを見る →",

    ent_foundation_title: "財団",
    ent_foundation_desc: "非政治・非営利の団体：カメルーンの恵まれない人々と地域を最優先に、技能と技術の共有・移転を行います。「Empowering Every Human Future」。",
    ent_foundation_link: "財団について →",

    ent_startup_title: "スタートアップ",
    ent_startup_desc: "NipponMboa が育成・展開する、生活に不可欠なニーズに応えるベンチャー群。まずはバイオガスの試験事業から。現場に根ざした具体的なイノベーション。",
    ent_startup_link: "ベンチャーを見る →",

    ent_training_title: "職業訓練",
    ent_training_desc: "建設関連職（配管・電気技術）の職業訓練。若者に実践的で雇用につながる技能を提供します。近日開始。",
    ent_training_link: "詳しく見る →",

    ent_academy_title: "ランゲージアカデミー",
    ent_academy_desc: "日本語・フランス語・英語を、オンラインと対面で学習。ガイド付き自習にも対応。専用プラットフォームはすでに公開中。",
    ent_academy_link: "アカデミーへ ↗",

    f_title: "NipponMboa 財団",
    f_hero_title: "Empowering Every Human Future",
    f_hero_sub: "専門知識を機会に変える非営利団体です。知識と技術を、それが息づくあらゆる場所――まず日本、そして世界中――から集め、等しい想いで、最も必要とする地域へ届けます。",
    f_hero_cta1: "私たちの使命",
    f_hero_cta2: "寄付する",

    f_nav_mission: "私たちの使命",
    f_nav_governance: "ガバナンス",
    f_nav_blog: "ブログ",
    f_nav_donate: "寄付する",

    f_mission_title: "私たちの使命",
    f_mission_subtitle: "知識を分かち合い、人生を変える",
    f_mission_intro: "NipponMboa 財団は、知識に国境はないと信じています。私たちは、人生を変える技能・技術・理解を――言語から文化、そして進歩のための手段に至るまで――共有し移転し、それらをカメルーンで最も必要とする人々と地域へ届けます。私たちは、日本を筆頭とする世界中の専門知識と、カメルーン自身の内側から育ちつつある優れた人材とを結びつけます。",

    f_gov_title: "ガバナンス",
    f_gov_subtitle: "透明で体系的な団体",
    f_gov_text: "財団は主権的な総会と理事会（執行局）によって運営されます。",
    f_board_title: "理事会",
    f_board_subtitle: "執行局のメンバー",
    f_role_president: "会長",
    f_role_vp: "副会長",
    f_role_sg: "事務局長",
    f_role_treasurer: "会計",
    f_name_president: "オモコ ブリジット",
    f_name_vp: "アブゥム フレデイ",
    f_name_sg: "ビコレーネ ウィルフリード",
    f_name_treasurer: "メンゲ シドリック",

    f_blog_title: "ブログ",
    f_blog_subtitle: "これからの活動と、これまでの活動",
    f_blog_soon_title: "活動とお知らせ ― 近日公開",
    f_blog_soon_text: "現場での私たちの歩み――これからの、そしてすでに実施した研修・ワークショップ・取り組み――をお伝えする準備を進めています。それまでは Facebook で最新情報をご覧ください。",
    f_blog_follow: "Facebook でフォローする",

    f_donate_title: "寄付する",
    f_donate_text: "皆さまのご支援が、知識と不可欠な技術を最も必要とする人々へ届けます。ご寄付・パートナー・ご協力については、ぜひお問い合わせください。喜んでご案内します。",
    f_donate_btn: "協力についてお問い合わせ",

    f_contact_title: "お問い合わせ",
    f_contact_subtitle: "カメルーンの地域社会に尽くす財団",

    s_title: "NipponMboa スタートアップ",
    s_hero_title: "不可欠なニーズを解決するために生まれたベンチャー",
    s_hero_sub: "NipponMboa は、すでに手の届く資源を活かして課題を機会に変えるスタートアップを育成・展開します。カメルーンの現場に根ざした具体的なイノベーション。",
    s_hero_cta1: "ベンチャーを見る",
    s_hero_cta2: "プロジェクトを提案",
    s_hero_badge: "ビジョンから確かな成果へ",

    s_intro_title: "ベンチャーへの取り組み",
    s_intro_subtitle: "課題を機会に変える",
    s_intro_text: "NipponMboa の各ベンチャーは、現場で観察された本物のニーズから始まり、地域と国際の技術・ノウハウを動員して持続的に応えます。小さく始め、実環境で検証し、うまくいくものを育てます。",

    s_ventures_title: "ベンチャー",
    s_ventures_subtitle: "成長するポートフォリオ、まずはバイオガスから",
    s_biogas_tag: "試験事業",
    s_biogas_title: "バイオガス・パイロット",
    s_biogas_desc: "有機廃棄物をクリーンエネルギーと肥料に変えるバイオガス試験事業。カメルーンの地域が抱えるエネルギーと農業のニーズへの具体的な答えです。NipponMboa ポートフォリオの最初のベンチャー。",
    s_biogas_f1: "有機廃棄物からのクリーンエネルギー",
    s_biogas_f2: "薪や輸入ガスへの依存を低減",
    s_biogas_f3: "地域農業のための天然肥料",
    s_biogas_status: "ステータス：試験運用中",

    s_soon_tag: "近日",
    s_soon_title: "さらなるベンチャーを準備中",
    s_soon_desc: "NipponMboa はエネルギー、アグリテック、デジタル技術の新たなベンチャーを準備しています。プロジェクトやアイデアがあればぜひご相談ください。",

    s_cta_title: "一緒に築くプロジェクトは？",
    s_cta_text: "起業家、投資家、技術パートナーの皆さま：NipponMboa はインパクトを生むアイデアを歓迎します。",
    s_cta_btn: "プロジェクトを提案",

    t_title: "NipponMboa — 職業訓練",
    t_hero_title: "未来の仕事につながる実践的な技能",
    t_hero_sub: "建設関連職（配管・電気技術）の職業訓練。市場のニーズに根ざした、具体的で雇用につながる技能を若者に提供します。",
    t_hero_cta1: "コース",
    t_hero_cta2: "情報を受け取る",
    t_hero_badge: "近日開始",

    t_intro_title: "なぜ建設関連の訓練か？",
    t_intro_subtitle: "不可欠な職種、絶えない需要",
    t_intro_text: "建設・土木の職種は、具体的で持続的な就業機会を提供します。NipponMboa は実践重視の職業訓練を立ち上げ、即戦力でカメルーン市場に求められる有資格技術者を育てます。",

    t_fields_title: "コース",
    t_fields_subtitle: "まずは5つのコース：建設関連とデジタル技術",
    t_f1_title: "配管",
    t_f1_desc: "給排水・衛生設備の設置、保守、修理。図面の読解、溶接、法令適合、住宅・商業向けのトラブル対応。",
    t_f2_title: "電気技術",
    t_f2_desc: "電気系統の設置と保守：配線、分電盤、安全、トラブル対応、住宅・業務用建物の法令適合。",
    t_f3_title: "ウェブ開発",
    t_f3_desc: "ウェブサイトとウェブアプリの設計・開発：HTML、CSS、JavaScript、データベース、公開までを実践的なプロジェクトで学びます。",
    t_f4_title: "モバイルアプリ開発（Flutter / React Native）",
    t_f4_desc: "FlutterとReact Nativeを使ったAndroid・iOS向けクロスプラットフォームアプリの開発：画面設計、アプリのロジック、オンラインサービス連携、公開。",
    t_f5_title: "データセンター技術者・エンジニア",
    t_f5_desc: "データセンターのサーバー、ネットワーク、電源、冷却の設置・運用・保守を業界標準に沿って学びます。",

    t_approach_title: "教育アプローチ",
    t_approach_subtitle: "日本のイノベーション、品質、卓越性に根ざした、実践を中心とする訓練",
    t_a1_title: "実践による学習",
    t_a1_desc: "ワークショップと実地演習で職の技を習得します。",
    t_a2_title: "経験豊富な講師",
    t_a2_desc: "地域と国際の現場プロによる指導。",
    t_a3_title: "雇用への適合",
    t_a3_desc: "労働市場のニーズに直結した技能。",
    t_a4_title: "日本の精神：革新・品質・卓越",
    t_a4_desc: "丁寧な仕事を尊ぶ日本の文化に根ざした訓練：厳密さ、細部へのこだわり、継続的改善（カイゼン）、品質のためのイノベーション。",

    t_cta_title: "訓練にご関心がありますか？",
    t_cta_text: "受付開始をお知らせする情報リストにご登録ください。",
    t_cta_btn: "情報を受け取る",
  }
};

/* ---------------- routing (GitHub Pages friendly) ----------------
   Pages are served as root-level .html files. Language is carried via
   a ?lang= query param and preserved across navigation. We also still
   support the legacy /{lang}/ path prefix and the 404.html ?p= redirect
   so shared links keep working. */
function groupGetLangFromURL() {
  // 1) explicit ?lang= query
  const params = new URLSearchParams(window.location.search);
  const q = params.get('lang');
  if (q && ['en', 'fr', 'ja'].includes(q)) return q;
  // 2) legacy /{lang}/ path prefix
  const m = window.location.pathname.match(/^\/(en|fr|ja)(\/|$)/);
  if (m) return m[1];
  // 3) a ?p= redirect path (from 404.html) that starts with /{lang}
  const p = params.get('p');
  if (p) {
    const pm = decodeURIComponent(p).match(/^\/(en|fr|ja)(\/|$)/);
    if (pm) return pm[1];
  }
  return null;
}

function groupNavigateToLang(lang) {
  const url = new URL(window.location.href);
  url.searchParams.set('lang', lang);
  window.location.href = url.pathname + url.search + window.location.hash;
}

let groupCurrentLang = 'fr';

function groupApplyLang(lang) {
  groupCurrentLang = lang;
  const t = groupI18n[lang];
  if (!t) return;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.innerHTML = t[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (t[key] !== undefined) el.placeholder = t[key];
  });
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

function groupInitLanguage() {
  // No redirects here. 404.html performs any one-time redirect to the correct
  // root .html file. On a normally-served page we simply apply the language
  // from ?lang= / path prefix / ?p= (whichever is present), defaulting to FR.
  // Normalize a stray ?p= (legacy) into a clean ?lang= URL without reloading.
  const params = new URLSearchParams(window.location.search);
  const lang = groupGetLangFromURL() || 'fr';
  if (params.get('p')) {
    window.history.replaceState(null, '', `${window.location.pathname}?lang=${lang}${window.location.hash}`);
  }
  groupApplyLang(lang);
}

/* ---------------- navigation helpers ---------------- */
function groupNavigateToPage(page) {
  const lang = groupGetLangFromURL() || 'fr';
  // '' => group hub (index), otherwise root-level {page}.html
  const file = page ? `${page}.html` : 'index.html';
  window.location.href = `/${file}?lang=${lang}`;
}

function groupOpenContactForm() {
  window.open('https://forms.gle/MVnEEwQ3kff55KgZ9', '_blank');
}

/* ---------------- wire up (all null-guarded) ---------------- */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      groupNavigateToLang(btn.dataset.lang);
    });
  });

  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  }
  if (navLinks) {
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }
});

groupInitLanguage();

/* ===== NEWS & EVENTS CAROUSEL ===== */
let currentSlide = 1;
let autoSlideInterval;

function showSlide(slideNumber) {
  const slides = document.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.dot');
  if (!slides.length) return;

  // Wrap around if needed
  if (slideNumber > slides.length) {
    currentSlide = 1;
  } else if (slideNumber < 1) {
    currentSlide = slides.length;
  } else {
    currentSlide = slideNumber;
  }

  slides.forEach(slide => slide.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));

  slides[currentSlide - 1].classList.add('active');
  if (dots[currentSlide - 1]) dots[currentSlide - 1].classList.add('active');
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function prevSlide() {
  showSlide(currentSlide - 1);
}

function startAutoSlide() {
  autoSlideInterval = setInterval(nextSlide, 15000);
}

function stopAutoSlide() {
  clearInterval(autoSlideInterval);
}

document.addEventListener('DOMContentLoaded', () => {
  const carouselContainer = document.querySelector('.carousel-container');
  if (!carouselContainer) return; // page has no carousel

  const prevBtn = document.querySelector('.prev-btn');
  const nextBtn = document.querySelector('.next-btn');

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      stopAutoSlide();
      startAutoSlide();
    });

    nextBtn.addEventListener('click', () => {
      nextSlide();
      stopAutoSlide();
      startAutoSlide();
    });
  }

  const dots = document.querySelectorAll('.dot');
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index + 1);
      stopAutoSlide();
      startAutoSlide();
    });
  });

  startAutoSlide();

  carouselContainer.addEventListener('mouseenter', stopAutoSlide);
  carouselContainer.addEventListener('mouseleave', startAutoSlide);
});
