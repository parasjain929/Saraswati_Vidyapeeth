/*
 * Vidya knowledge base: answers common student and parent questions with no AI
 * and no API key. Used on its own, or as the fallback when the AI is unavailable.
 *
 * To add a topic, copy any entry below:
 *   k:      keywords or phrases (lower case). Multi-word phrases score higher.
 *   a:      the answer, in simple Markdown (**bold**, - lists, [link](page.html)).
 *   follow: optional suggested next questions.
 *   handoff: false hides the "talk to a counsellor" buttons for that answer.
 */
(function (root) {
  "use strict";

  var PHONE = "+91 85109 60901";
  var VERIFY = "\n\n_Dates, eligibility and patterns change every year, so always confirm on the official website._";

  var INTENTS = [
    /* ---------- Safety (always checked first) ---------- */
    {
      id: "distress", priority: 100, handoff: false,
      k: ["suicide", "suicidal", "kill myself", "end my life", "want to die", "self harm", "hurt myself", "no reason to live",
          "cant go on", "can't go on", "give up on life", "khudkushi", "marna chahta", "marna chahti", "jeena nahi", "mar jaun"],
      a: "I'm really sorry you're feeling this way. You don't have to carry it alone.\n\n" +
         "Please talk to someone you trust right now: a parent, friend, teacher or relative. You can also call **Tele-MANAS**, India's free 24x7 mental-health helpline, on **14416** or **1-800-891-4416**. If you're in immediate danger, call **112**.\n\n" +
         "Exams and admissions matter, but you matter more. There is always another path, and we'll help you find it when you're ready.",
    },

    /* ---------- Conversation ---------- */
    { id: "greeting", priority: 1, handoff: false,
      k: ["hi", "hello", "hey", "namaste", "namaskar", "good morning", "good evening", "good afternoon", "hii", "helo", "pranam"],
      a: "Namaste! I'm Vidya. I can help with choosing a stream or career, entrance exams, admissions in India or abroad, and scholarships.\n\nWhat would you like to know?",
      follow: ["Which stream after Class 10?", "How do I study abroad?", "What scholarships are there?"] },
    { id: "thanks", priority: 1, handoff: false,
      k: ["thank you", "thanks", "thank u", "thx", "dhanyavad", "dhanyawad", "shukriya", "great help", "helpful"],
      a: "You're welcome! If you'd like personalised advice, our counsellors are happy to help. Is there anything else I can answer?" },
    { id: "bye", priority: 1, handoff: false,
      k: ["bye", "goodbye", "see you", "alvida", "ok bye", "that's all", "thats all"],
      a: "All the best! Whenever you're ready, you can [book a counselling session](contact.html) or WhatsApp us on " + PHONE + "." },
    { id: "who", priority: 2, handoff: false,
      k: ["who are you", "what are you", "are you human", "are you a bot", "are you real", "your name", "are you ai"],
      a: "I'm **Vidya**, Saraswati Vidyapeeth's virtual admissions guide. I answer general questions instantly. For advice about your own situation, our human counsellors are the best people to talk to." },

    /* ---------- About Saraswati Vidyapeeth ---------- */
    { id: "services", priority: 3,
      k: ["services", "what do you offer", "what services", "your services", "offerings", "what does saraswati vidyapeeth do"],
      a: "We support students through the whole journey:\n\n- **Career guidance:** one-to-one counselling on strengths, interests and stream or course choice\n- **University admissions in India:** shortlists, applications and deadlines\n- **Study abroad:** countries, courses, tests, essays, applications and visa documents\n- **Scholarship assistance:** finding scholarships you're eligible for and applying well\n- **Student support:** through offers, enrolment and settling in\n\nSee [all services](services.html).",
      follow: ["How does counselling work?", "How much does it cost?"] },
    { id: "process", priority: 3,
      k: ["how does it work", "how it works", "process", "steps", "how does counselling work", "first session", "what happens in session", "counselling session"],
      a: "It's four clear steps:\n\n1. **Discover:** a first conversation about the student's interests, strengths and goals\n2. **Plan:** a personal roadmap of careers, courses, universities, exams and timelines\n3. **Apply:** strong applications and scholarship requests, with deadlines managed\n4. **Arrive:** support with offers, enrolment and settling in\n\nYou can [book a session](contact.html) to get started." },
    { id: "book", priority: 4,
      k: ["book", "appointment", "schedule", "counsellor", "talk to a counsellor", "speak to a counsellor", "real person", "human counsellor", "talk to counsellor", "speak to counsellor", "talk to a human", "call me", "callback", "call back", "meet counsellor", "counsellor se baat", "baat karni"],
      a: "Of course! You can:\n\n- [Book a counselling session](contact.html) online\n- Call or WhatsApp us on **" + PHONE + "**\n- Email **info@saraswatividyapeeth.in**\n\nA counsellor will get back to you to confirm a time." },
    { id: "contact", priority: 3,
      k: ["contact", "phone number", "phone", "email", "whatsapp", "number", "reach you", "address", "location", "where are you", "office"],
      a: "You can reach us on:\n\n- **Phone / WhatsApp:** " + PHONE + "\n- **Email:** info@saraswatividyapeeth.in\n\nOr [book a session online](contact.html)." },
    { id: "fees", priority: 3,
      k: ["fee", "fees", "cost of counselling", "charges", "price", "pricing", "how much do you charge", "kitna paisa", "kitne paise", "paid", "free counselling", "is it free"],
      a: "It depends on the support a student needs, from a single guidance session to end-to-end admissions help. A counsellor will explain the options and fees clearly before you commit to anything.\n\nWant to [request a call-back](contact.html)?" },
    { id: "guarantee", priority: 3,
      k: ["guarantee", "guaranteed", "100%", "sure admission", "confirm admission", "pakka admission", "assured"],
      a: "We don't guarantee admission, and you should be careful of anyone who does. Decisions are made by each institution. What we do is help students make strong, well-timed applications to a balanced list of colleges, which gives them the best realistic chance." },
    { id: "mode", priority: 3,
      k: ["online", "offline", "in person", "video call", "zoom", "visit", "come to office"],
      a: "Get in touch and we'll arrange a format that works for your family. [Book a session](contact.html) or WhatsApp " + PHONE + "." },

    /* ---------- Stream & career choice ---------- */
    { id: "stream10", priority: 5,
      k: ["stream after 10", "after 10", "class 10", "which stream", "choose stream", "stream selection", "science or commerce", "commerce or arts", "science commerce arts", "10 ke baad", "stream kaun"],
      a: "Choosing a stream after Class 10 is easier when you start with the student, not the stream:\n\n- **Interest:** which subjects do you enjoy beyond exams?\n- **Aptitude:** where do you consistently do well over several years?\n- **Direction:** which careers make you curious? Work backwards to the subjects they need.\n\n**Science** suits engineering, medicine and research. **Commerce** leads to finance, business, CA and economics. **Humanities** leads to law, psychology, design, media, civil services and more. All three lead to excellent careers.",
      follow: ["PCM or PCB?", "Careers in commerce", "Careers in humanities"] },
    { id: "pcm_pcb", priority: 5,
      k: ["pcm", "pcb", "pcmb", "maths or biology", "math or bio", "biology or maths"],
      a: "- **PCM** (Physics, Chemistry, Maths) opens engineering, architecture, computer science, data science, physics research and defence technical entries.\n- **PCB** (Physics, Chemistry, Biology) opens medicine, dentistry, pharmacy, nursing, biotechnology and allied health.\n- **PCMB** keeps both doors open, but it's a heavier workload.\n\nIf you love both subjects and can manage the load, PCMB gives flexibility. Otherwise, choose the one you'd enjoy studying every day." },
    { id: "after12", priority: 4,
      k: ["after 12", "class 12", "12 ke baad", "after school", "which course", "what to do after", "course after"],
      a: "After Class 12, the options depend on your stream and interests:\n\n- **Science:** engineering, medicine, pure sciences, architecture, pharmacy, design, data science\n- **Commerce:** B.Com, BBA, economics, CA, CS, CMA, finance and analytics\n- **Humanities:** law, psychology, journalism, design, liberal arts, civil-services preparation\n\nMany fields, such as design, law, management and liberal arts, are open to every stream. Tell me your stream and interests and I'll suggest a few paths.",
      follow: ["Careers in commerce", "Careers in humanities", "Alternatives to MBBS"] },
    { id: "confused", priority: 3,
      k: ["confused", "don't know what to do", "dont know what to do", "no idea", "which career", "career options", "suggest career", "best career", "career choice", "kya karu", "samajh nahi"],
      a: "That's completely normal, and it's exactly what counselling is for. A good starting point:\n\n1. List subjects and activities you **enjoy**, even outside school.\n2. Note what you're **good at**, and what others ask your help with.\n3. Think about what **matters to you**: helping people, building things, creativity, money, stability.\n\nWhere these overlap usually points to a few careers worth exploring. A counsellor can map them properly with you in one session.",
      follow: ["Which stream after Class 10?", "Book a counselling session"] },
    { id: "commerce", priority: 4,
      k: ["commerce career", "careers in commerce", "commerce", "b.com", "bcom", "ca ", "chartered accountant", "company secretary", "cma", "accountancy", "finance career"],
      a: "Commerce opens many paths:\n\n- **Professional courses:** Chartered Accountancy (CA), Company Secretary (CS), Cost and Management Accountancy (CMA)\n- **Degrees:** B.Com, BBA, economics, banking and finance\n- **Growing fields:** financial analysis, business analytics, fintech, digital marketing\n- **Later:** an MBA, or law through integrated programmes\n\nMaths in Class 11-12 helps a lot for economics, analytics and finance." },
    { id: "humanities", priority: 4,
      k: ["humanities", "arts stream", "careers in humanities", "careers in arts", "arts career", "liberal arts"],
      a: "Humanities is a strong choice for many careers:\n\n- **Law** through five-year integrated programmes\n- **Psychology** and counselling\n- **Journalism, media and communication**\n- **Design and fine arts**\n- **Economics, public policy and civil services**\n- **Liberal arts**, teaching and research\n\nIt suits students who enjoy reading, writing, debating and understanding people and society." },

    /* ---------- Fields & exams ---------- */
    { id: "engineering", priority: 4,
      k: ["engineering", "engineer", "jee", "jee main", "jee advanced", "iit", "nit", "btech", "b.tech"],
      a: "For engineering in India:\n\n- **JEE Main** is used by NITs, IIITs and many other colleges, and is the qualifier for **JEE Advanced**, which is used for the IITs.\n- Many states and private universities have their own entrance exams too.\n- Choose a **branch** for interest and fit, not just rank: computer science, electronics, mechanical, civil, chemical and newer fields like AI and data science.\n\nA balanced college list and a clear preparation timeline make a big difference." + VERIFY,
      follow: ["Which engineering branch?", "Careers in AI and computer science"] },
    { id: "branch", priority: 4,
      k: ["which branch", "branch selection", "cse", "computer science or", "mechanical or", "electronics or", "best branch"],
      a: "Choose a branch on three things:\n\n- **Interest:** coding and logic (computer science), circuits and devices (electronics), machines (mechanical), structures (civil), processes (chemical)\n- **Long-term outlook,** not just this year's placements\n- **College and branch trade-off:** sometimes a preferred branch at a good college beats a popular branch at a weaker one\n\nA counsellor can help weigh specific options during choice filling." },
    { id: "cs_ai", priority: 4,
      k: ["computer science", "coding", "programming", "software", "ai", "artificial intelligence", "machine learning", "data science", "it career", "developer", "cyber security"],
      a: "Tech careers are open through several routes:\n\n- **B.Tech/BE** in computer science, IT, AI, ML or data science\n- **BCA**, then MCA, or a **B.Sc** in computer science or statistics\n- **Data science and analytics** also welcome maths, statistics and economics graduates\n\nWhatever the degree, real projects, internships and strong fundamentals in maths and programming matter most." },
    { id: "medical", priority: 4,
      k: ["medical", "doctor", "neet", "mbbs", "bds", "aiims", "medicine"],
      a: "For medical courses in India, **NEET-UG** is the entrance exam for MBBS, BDS and several related courses. You need PCB in Class 12.\n\n- Seats are allotted through counselling rounds: all-India quota and state quota.\n- Preparation usually runs alongside Class 11-12.\n- It's competitive, so it's wise to have backup options in allied health or life sciences." + VERIFY,
      follow: ["Alternatives to MBBS", "Exam stress"] },
    { id: "alt_mbbs", priority: 5,
      k: ["alternative to mbbs", "alternatives to mbbs", "other than mbbs", "without neet", "not mbbs", "biology careers", "bio careers", "pcb careers", "options for pcb"],
      a: "Biology opens many doors beyond MBBS:\n\n- **Allied health:** physiotherapy, nursing, optometry, medical lab technology, radiology\n- **Pharmacy** (B.Pharm)\n- **Biotechnology, microbiology and genetics:** research and industry\n- **Nutrition and dietetics, psychology**\n- **Environmental, agricultural and veterinary sciences**\n\nSome need NEET or other entrance exams, and some admit on Class 12 marks. Tell me what interests you and I'll narrow it down." },
    { id: "cuet", priority: 4,
      k: ["cuet", "central university", "delhi university", "du admission", "du "],
      a: "**CUET-UG** is used for undergraduate admission to central universities, including Delhi University, and many other universities. You choose test subjects based on the courses you're targeting, so check each university's subject requirements before registering." + VERIFY },
    { id: "law", priority: 4,
      k: ["law", "lawyer", "clat", "ailet", "llb", "nlu", "legal career", "advocate"],
      a: "For law after Class 12, five-year integrated programmes (BA LLB, BBA LLB and others) are popular.\n\n- **CLAT** is used by most National Law Universities.\n- **AILET** is used by NLU Delhi.\n- Several other universities run their own tests.\n\nLaw is open to every stream. Reading, reasoning and current affairs are the core skills." + VERIFY },
    { id: "design", priority: 4,
      k: ["design", "designer", "nid", "nift", "uceed", "fashion", "ux", "graphic design", "product design", "animation", "interior design"],
      a: "Design is open to every stream. Common entrance routes:\n\n- **NID DAT:** National Institute of Design\n- **NIFT:** fashion, textile and communication design\n- **UCEED:** design programmes at IITs\n- Several private universities have their own tests\n\nMost include a creative ability test and sometimes a studio test or portfolio review, so start sketching and building a portfolio early." + VERIFY },
    { id: "management", priority: 4,
      k: ["management", "bba", "ipmat", "mba", "business", "iim", "entrepreneur"],
      a: "Management after Class 12:\n\n- **BBA / BMS** degrees\n- **Integrated programmes (BBA + MBA),** for example through **IPMAT** at some IIMs\n- Later, an **MBA** through exams like CAT, usually after graduation and ideally some work experience\n\nIt suits students who enjoy people, problem-solving and leadership." + VERIFY },
    { id: "architecture", priority: 4,
      k: ["architecture", "architect", "nata", "b.arch", "barch"],
      a: "For a B.Arch, the common routes are **NATA** and **JEE Main Paper 2**. Maths in Class 12 is generally required. Architecture combines creativity, drawing and technical thinking, and the programme usually runs for five years." + VERIFY },
    { id: "psychology", priority: 4,
      k: ["psychology", "psychologist", "counselling career", "therapist"],
      a: "Psychology is open to all streams. The usual path is a BA or B.Sc in psychology, then a master's degree, then specialisation in clinical, counselling, organisational, school or sports psychology. Clinical practice in India needs further recognised qualifications, so plan the full route early." },
    { id: "civil", priority: 4,
      k: ["upsc", "ias", "ips", "civil services", "government job", "sarkari naukri", "ssc", "bank po"],
      a: "Civil services (IAS, IPS, IFS and others) are recruited through the **UPSC Civil Services Examination**, which you can take after graduation in any subject. Other government routes include SSC, banking and state public service commissions.\n\nA strong graduation subject that you enjoy, plus wide reading, is a great foundation." },
    { id: "defence", priority: 4,
      k: ["nda", "army", "navy", "air force", "defence", "defense", "military"],
      a: "After Class 12, the **NDA** exam (conducted by UPSC) is the main entry to the Army, Navy and Air Force academies; the Air Force and Navy wings need Physics and Maths. There are also later entries after graduation. Physical fitness and medical standards matter as much as the written exam." + VERIFY },
    { id: "media", priority: 4,
      k: ["journalism", "mass communication", "media", "film", "content creator", "advertising"],
      a: "Media careers include journalism, advertising, public relations, film, digital content and corporate communication. Common routes are a BA in journalism or mass communication, or a liberal-arts degree, plus a strong portfolio of writing, video or design work and internships." },
    { id: "hotel", priority: 4,
      k: ["hotel management", "hospitality", "chef", "culinary", "tourism", "nchm"],
      a: "Hotel management and hospitality lead to careers in hotels, aviation, events, tourism and culinary arts. Admission to many institutes is through entrance exams such as **NCHM JEE**, plus private university tests." + VERIFY },
    { id: "pharmacy", priority: 4,
      k: ["pharmacy", "b.pharm", "pharmacist", "nursing", "bsc nursing", "physiotherapy", "bpt"],
      a: "**Pharmacy, nursing and physiotherapy** are strong healthcare careers for PCB students. Admission is through state or university entrance exams, NEET for some institutions, or Class 12 marks, depending on the college. Check each college's admission route." + VERIFY },
    { id: "lowmarks", priority: 4,
      k: ["low marks", "less marks", "low percentage", "failed", "fail", "backup", "poor marks", "kam marks", "low rank", "didn't qualify", "not selected"],
      a: "Lower marks or rank don't close your future. There are good options:\n\n- Courses that admit on **entrance exams or interviews** rather than board marks\n- **Private and state universities** with good programmes\n- **Skill-based and diploma routes**, then lateral entry\n- A **planned gap year** to retake an exam, if it's truly worth it\n\nA counsellor can review your marks and suggest realistic, positive next steps." },
    { id: "gapyear", priority: 4,
      k: ["gap year", "drop year", "drop", "take a drop", "repeat exam", "reattempt"],
      a: "A gap year can work well if it has a clear plan: a specific exam target, a study schedule, and a backup admission option in place. Before deciding, compare honestly what you'd gain against the year spent. A counsellor can help you weigh it." },
    { id: "college", priority: 4,
      k: ["choose college", "which college", "best college", "college selection", "good college", "ranking", "nirf", "shortlist"],
      a: "Rankings are a starting point, not a decision. Also weigh:\n\n- The **programme:** curriculum, faculty, practical exposure\n- **Outcomes:** internships, placements, higher-study destinations\n- **Recognition and accreditation** for the field\n- **Cost and value,** including scholarships\n- **Fit:** location and campus culture\n\nAim for a balanced shortlist of a few ambitious, several realistic and a couple of safe options. See our [guide](resources.html#choosing-college)." },

    /* ---------- Study abroad ---------- */
    { id: "abroad", priority: 4,
      k: ["study abroad", "abroad", "foreign", "overseas", "videsh", "bahar padhai", "international university", "study outside india"],
      a: "Studying abroad works best when you start **12-18 months** before the intake:\n\n1. Clarify goals, course and **budget**\n2. Shortlist **countries and universities**\n3. Take required **tests** (English proficiency, and SAT/GRE/GMAT where needed)\n4. Prepare **SOPs, essays and recommendations**\n5. Apply, look for **scholarships**, then handle offers and **visa documents**\n\nSee our [study-abroad page](study-abroad.html) or share your details for a personalised plan.",
      follow: ["Which country is best?", "IELTS or TOEFL?", "How much does it cost?"] },
    { id: "country", priority: 5,
      k: ["which country", "best country", "uk or usa", "usa or uk", "canada or", "germany", "australia", "ireland", "new zealand", "usa", "uk ", "canada", "singapore", "country comparison"],
      a: "The \"best\" country depends on your course, budget and plans:\n\n- **Course strength:** universities that are strong in your subject\n- **Budget:** tuition and living costs vary widely by country and city\n- **Programme length:** for example, many UK master's degrees are one year, while US master's degrees are often two\n- **Post-study work options and visa rules,** which change often, so check official government sources\n\nA counsellor can compare two or three countries side by side for your profile." },
    { id: "abroad_cost", priority: 4,
      k: ["cost of studying abroad", "abroad cost", "how expensive", "budget", "living cost", "tuition", "kitna kharcha", "expense"],
      a: "Costs vary a lot by country, city, university and course, so rather than quoting numbers that change, we build a budget from each university's official tuition and living-cost estimates.\n\nWays to lower costs: **scholarships and assistantships**, countries with low or no public tuition, shorter programmes, and **education loans**.",
      follow: ["Scholarships for studying abroad", "Education loans"] },
    { id: "english_test", priority: 5,
      k: ["ielts", "toefl", "pte", "duolingo", "english test", "english proficiency"],
      a: "**IELTS, TOEFL and PTE** are the most widely accepted English tests. Some universities also accept others.\n\n- Check which tests and minimum scores your **target universities** accept.\n- Visa requirements may specify particular tests.\n- Leave time to **retake** if needed.\n\nPick the format you're most comfortable with that all your targets accept." + VERIFY },
    { id: "sat_gre", priority: 5,
      k: ["sat", "act", "gre", "gmat", "standardised test", "standardized test"],
      a: "- **SAT/ACT:** for undergraduate study, mainly in the US; many universities have test-optional or test-required policies, so check each one.\n- **GRE:** for many master's and PhD programmes.\n- **GMAT** (or GRE): for business schools.\n\nPlan at least two to three months of preparation, and time for a retake." + VERIFY },
    { id: "sop", priority: 5,
      k: ["sop", "statement of purpose", "personal statement", "essay for university", "college essay", "lor", "recommendation letter", "letter of recommendation"],
      a: "A strong **SOP or personal statement**:\n\n- Answers the prompt directly\n- Tells **your** story with specific examples, not a list of qualities\n- Connects your past experience to the course and your future goals\n- Is honest, clear and well structured\n\nFor **recommendation letters**, choose teachers or supervisors who know you well, ask early, and share your CV and goals with them. We help students shape these in their own voice." },
    { id: "visa", priority: 5,
      k: ["visa", "student visa", "f1", "f-1", "visa interview", "visa rejected"],
      a: "Student visa requirements differ by country and change often. Typically you'll need an offer letter, proof of funds, valid test scores and supporting documents, and sometimes an interview.\n\nAlways follow the **official embassy or government website** for your destination. We help you organise documents and prepare, but the decision rests with the authorities." },

    /* ---------- Scholarships & finance ---------- */
    { id: "scholarship", priority: 4,
      k: ["scholarship", "scholarships", "financial aid", "chhatravritti", "chatravriti", "free education", "fee waiver", "funding"],
      a: "There are four main types of scholarship:\n\n- **Merit-based:** marks, ranks, achievements\n- **Need-based:** family income\n- **Government schemes:** many are listed on the **National Scholarship Portal** (scholarships.gov.in) and state portals\n- **University and private:** from institutions, foundations and companies, in India and abroad\n\nEach provider sets its own criteria and deadlines. Try our [eligibility check](scholarships.html#check) and a counsellor will suggest ones worth applying for.",
      follow: ["Scholarships for studying abroad", "How to write a scholarship essay"] },
    { id: "abroad_scholarship", priority: 5,
      k: ["abroad scholarship", "scholarships for studying abroad", "scholarship abroad", "international scholarship", "fully funded", "assistantship"],
      a: "Funding for study abroad comes from:\n\n- **University scholarships:** merit awards, often considered automatically at admission\n- **Government scholarships** from destination countries\n- **Foundations and private trusts**\n- **Assistantships** (teaching or research), especially for master's and PhD study\n\nFully funded awards are competitive, so apply early and widely. Share your profile and we'll match options." },
    { id: "essay", priority: 5,
      k: ["scholarship essay", "how to write a scholarship essay", "essay tips", "write essay"],
      a: "Scholarship essays that stand out:\n\n- **Answer the actual question.** Re-read it before every draft.\n- **Be specific.** One real story beats a list of adjectives.\n- **Show direction:** link your past, your goals, and how the scholarship helps.\n- **Sound like yourself,** in clear and simple language.\n\nAvoid going over the word limit, using one generic essay everywhere, and last-minute submissions. Read our [full guide](resources.html#scholarship-essay)." },
    { id: "loan", priority: 4,
      k: ["education loan", "loan", "bank loan", "student loan", "finance my studies"],
      a: "Education loans are offered by public and private banks and some non-bank lenders, for study in India and abroad. Compare the **interest rate, collateral requirements, moratorium period, processing fees and repayment terms**. The government's **Vidya Lakshmi** portal lists several bank schemes. Read terms carefully before signing." },

    /* ---------- Well-being & parents ---------- */
    { id: "stress", priority: 6,
      k: ["stress", "stressed", "anxiety", "anxious", "pressure", "tension", "scared", "nervous", "exam fear", "depressed", "overwhelmed", "dar lag", "can't focus", "cant focus", "motivation"],
      a: "Feeling stressed before exams and admissions is very common, and it's okay to talk about it. A few things that help:\n\n- Break preparation into **small daily goals**\n- Protect **sleep, meals and short breaks**: they improve memory and focus\n- Limit comparison with others, especially on social media\n- **Talk to someone** you trust about how you feel\n\nIf it ever feels like too much, the **Tele-MANAS** helpline (**14416**) is free and available 24x7. And remember, there's always more than one path to a good future.",
      handoff: false },
    { id: "parents", priority: 4,
      k: ["parent", "parents", "my son", "my daughter", "my child", "family pressure", "parents want", "mummy papa", "papa", "convince parents"],
      a: "Career decisions go best when students and parents plan together:\n\n- Let the student explain what excites them, and why\n- Talk openly about expectations, concerns and finances\n- Look at real information on each option, not just reputation\n\nIf there's disagreement, a neutral counsellor can really help. We often meet students and parents together to find a plan everyone believes in." },
  ];

  /* ---------- Matching ---------- */
  var SYN = {
    "10th": "10", tenth: "10", x: "10", "12th": "12", twelfth: "12", xii: "12",
    videsh: "abroad", bahar: "abroad", padhai: "study", padhna: "study",
    naukri: "job", jobs: "job", kharcha: "cost", paisa: "cost", fees: "fee",
    counselor: "counsellor", counseling: "counselling", colleges: "college",
    universities: "university", univ: "university", scholarhsip: "scholarship", scolarship: "scholarship",
    enginering: "engineering", medicle: "medical", aboard: "abroad",
  };

  function normalize(text) {
    var t = (" " + String(text).toLowerCase() + " ")
      .replace(/[’']/g, "'")
      .replace(/[^a-z0-9ऀ-ॿ'%.+\s]/g, " ")
      .replace(/\s+/g, " ");
    return " " + t.trim().split(" ").map(function (w) { return SYN[w] || w; }).join(" ") + " ";
  }

  function scoreIntent(text, intent) {
    var score = 0;
    intent.k.forEach(function (kw) {
      var k = normalize(kw);
      if (text.indexOf(k) !== -1) {
        var words = k.trim().split(" ").length;
        score += words > 1 ? words * 2 : 1.5;
      }
    });
    return score;
  }

  function match(text) {
    var t = normalize(text);
    var best = null, bestScore = 0;
    INTENTS.forEach(function (it) {
      var s = scoreIntent(t, it);
      if (!s) return;
      if (it.id === "distress") s += 1000;
      var total = s + it.priority * 0.01;
      if (total > bestScore) { best = it; bestScore = total; }
    });
    // Short greetings/thanks only win when the message is short.
    if (best && (best.id === "greeting" || best.id === "thanks") && t.trim().split(" ").length > 6) {
      var alt = null, altScore = 0;
      INTENTS.forEach(function (it) {
        if (it.id === "greeting" || it.id === "thanks") return;
        var s = scoreIntent(t, it);
        if (s > altScore) { alt = it; altScore = s; }
      });
      if (alt) best = alt;
    }
    return best;
  }

  var FALLBACK = {
    id: "fallback",
    a: "That's a great question, and one our counsellors can answer properly for your situation. Would you like to talk to one?\n\nMeanwhile, I can help with topics like **choosing a stream**, **entrance exams**, **studying abroad** and **scholarships**.",
    follow: ["Which stream after Class 10?", "How do I study abroad?", "What scholarships are there?"],
  };

  function answer(text) {
    var it = match(text) || FALLBACK;
    return {
      id: it.id,
      text: it.a,
      handoff: it.handoff !== false,
      follow: it.follow || [],
    };
  }

  function isDistress(text) {
    var it = match(text);
    return !!it && it.id === "distress";
  }

  var api = { answer: answer, isDistress: isDistress, intents: INTENTS };
  root.SV_KB = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
