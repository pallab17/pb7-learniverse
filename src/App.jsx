import React, { useState, useEffect } from "react";
import {
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
  Users,
  Globe,
  BookOpen,
  Award,
  ChevronDown,
  ArrowRight,
  PhoneCall,
  Laptop,
  MessageSquare,
  Code2,
  Terminal,
  Calculator,
  FlaskConical,
  Languages,
  Menu,
  X,
  FileText,
  Moon,
  Sun,
} from "lucide-react";

const WHATSAPP_NUMBER = "919674276324";
const CONTACT_EMAIL = "pb7learniverse@gmail.com";
const UDYAM_REG = "UDYAM-WB-08-0167271";

function BrandLogo({ size = "md" }) {
  const [imgError, setImgError] = useState(false);
  const dim =
    size === "sm"
      ? "w-11 h-11 sm:w-12 sm:h-12"
      : "w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20";

  if (!imgError) {
    return (
      <img
        src="/logo.jpeg"
        alt="PB7 Learniverse — Learn Create Grow"
        onError={() => setImgError(true)}
        className={`${dim} rounded-full object-cover shadow-sm border border-slate-200 dark:border-slate-700 shrink-0 bg-white`}
      />
    );
  }

  return (
    <div
      className={`${dim} rounded-full bg-gradient-to-br from-blue-700 via-cyan-600 to-amber-400 p-0.5 shadow-sm flex items-center justify-center shrink-0`}
    >
      <div className="w-full h-full rounded-full bg-slate-950 flex flex-col items-center justify-center text-white leading-none">
        <span className="text-sm font-extrabold tracking-tight text-amber-400">PB7</span>
        <span className="text-[8px] uppercase tracking-widest text-cyan-300 mt-0.5">Learn</span>
      </div>
    </div>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("pb7-theme");
      return saved ? saved === "dark" : true;
    }
    return true;
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTrack, setActiveTrack] = useState("maths");
  const [openFaq, setOpenFaq] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [legalModal, setLegalModal] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("pb7-theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("pb7-theme", "light");
    }
  }, [darkMode]);

  const [formData, setFormData] = useState({
    studentName: "",
    studentGrade: "",
    curriculum: "UK National Curriculum (Reception – Year 13)",
    parentName: "",
    countryCode: "+44",
    parentPhone: "",
    email: "",
    subject: "School Mathematics",
    preferredDate: "",
    preferredSlot: "",
    notes: "",
    consent: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const selectTrackAndScroll = (trackTitle) => {
    setFormData((prev) => ({ ...prev, subject: trackTitle }));
    const el = document.getElementById("book-demo");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    const message = `*New Free 30-Min Trial Booking — PB7 Learniverse*
----------------------------------
*Student Name:* ${formData.studentName}
*Year / Grade:* ${formData.studentGrade}
*Curriculum / Country:* ${formData.curriculum}
*Selected Subject / Track:* ${formData.subject}
*Parent Name:* ${formData.parentName}
*Parent WhatsApp:* ${formData.countryCode} ${formData.parentPhone}
*Email:* ${formData.email || "Not provided"}
*Preferred Date:* ${formData.preferredDate}
*Preferred Window:* ${formData.preferredSlot}
*Learning Goals:* ${formData.notes || "Diagnostic skill assessment"}
----------------------------------
Please share the Google Meet link for our 1-on-1 session.`;

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const countriesSupported = [
    { flag: "🇬🇧", name: "United Kingdom", board: "11+ / SATs / GCSE" },
    { flag: "🇨🇦", name: "Canada", board: "JK–Gr 12 Provincial" },
    { flag: "🇺🇸", name: "USA", board: "Common Core / AP" },
    { flag: "🇮🇳", name: "India", board: "CBSE / ICSE / ISC" },
    { flag: "🇦🇪", name: "UAE", board: "IB / British / CBSE" },
    { flag: "🇦🇺", name: "Australia", board: "ACARA K–12" },
    { flag: "🇸🇬", name: "Singapore", board: "MOE / Cambridge" },
    { flag: "🇳🇿", name: "New Zealand", board: "NCEA / Cambridge" },
  ];

  const curriculumTracks = {
    maths: {
      id: "maths",
      badge: "Reception / JK to Year 13 / Grade 12 • UK, Canada, India & Global",
      title: "School Mathematics",
      subtitle:
        "Skill-by-skill 1-on-1 mathematics tutoring mapped to UK National Curriculum (11+, SATs, GCSE, A-Level), Canadian K–12, Indian CBSE/ICSE, and US Common Core.",
      techStack: ["Number Sense", "Algebra", "Geometry", "Trigonometry", "Probability & Calculus"],
      modules: [
        {
          stage: "Early Years & Primary (Reception/JK – Year 6 / Grade 6)",
          topics:
            "Place value, fractions, decimals, percentages, perimeter & area, order of operations, and multi-step word problems.",
        },
        {
          stage: "Lower Secondary / Middle School (Years 7–9 / Grades 7–9)",
          topics:
            "Negative integers, variable expressions, proportional relationships, linear functions, Pythagoras' theorem, and transformations.",
        },
        {
          stage: "Upper Secondary & Senior (Years 10–13 / Grades 10–12)",
          topics:
            "Quadratic & exponential functions, simultaneous equations, circle theorems, trigonometric ratios, vectors, derivatives & integrals.",
        },
      ],
      deliverables: [
        "Real-time diagnostic skill check in the 30-min trial",
        "Structured concept mastery + board/past-paper exam prep",
        "Weekly progress summary shared directly with parents",
      ],
    },
    science: {
      id: "science",
      badge: "Year 1 / Grade 1 to Year 11 / Grade 12 • UK, Canada, India & Global",
      title: "School Science (Biology, Chemistry & Physics)",
      subtitle:
        "Inquiry-based 1-on-1 science mentoring covering UK Key Stages 1–4 (GCSE Combined & Triple Science), Canadian K–12 Science, and Indian CBSE/ICSE.",
      techStack: ["Biology", "Chemistry", "Physics", "Earth & Space", "Scientific Inquiry"],
      modules: [
        {
          stage: "Primary Science (Years 1–6 / Grades 1–6)",
          topics:
            "Everyday materials, living things & habitats, rocks & magnets, states of matter, Earth's orbit, ecosystems, and solar system.",
        },
        {
          stage: "Middle School Science (Years 7–9 / Grades 7–9)",
          topics:
            "Cells & body systems, elements & compounds, particle motion, energy transfer, photosynthesis, and experimental design.",
        },
        {
          stage: "High School & GCSE / Board Science (Years 10–11 / Grades 10–12)",
          topics:
            "Chemical bonding, osmosis & genetics, protein synthesis, forces & projectile motion, waves, and magnetic fields.",
        },
      ],
      deliverables: [
        "Visual explanations that simplify complex lab & theory topics",
        "Structured exam-style question practice & diagram mastery",
        "Personalised revision plan before school assessments",
      ],
    },
    english: {
      id: "english",
      badge: "Reception / JK to Year 13 / Grade 12 • UK English, Canadian ELA & India",
      title: "English & Language Arts",
      subtitle:
        "Comprehensive 1-on-1 reading, grammar, vocabulary, and analytical writing aligned with UK English, Canadian English Language Arts (ELA), and CBSE/ICSE.",
      techStack: ["Phonics & Reading", "Grammar & Syntax", "Creative Writing", "Persuasive Essays"],
      modules: [
        {
          stage: "Foundational Literacy (Reception/JK – Year 6 / Grade 6)",
          topics:
            "Phonics, sight words, nouns, verb tenses, conjunctions, prefixes/suffixes, synonyms/antonyms, and reading comprehension.",
        },
        {
          stage: "Middle Years ELA (Years 7–9 / Grades 7–9)",
          topics:
            "Greek & Latin roots, phrases & clauses, active vs. passive voice, personification, allusions, and structured paragraphing.",
        },
        {
          stage: "GCSE & Senior English (Years 10–13 / Grades 10–12)",
          topics:
            "Audience & tone analysis, parallel language, rhetorical devices, claims & counterclaims, and persuasive essay writing.",
        },
      ],
      deliverables: [
        "Individualised reading & writing feedback every session",
        "Stronger grammar accuracy, vocabulary range & essay structure",
        "Confidence in school comprehension & written exams",
      ],
    },
    python: {
      id: "python",
      badge: "Ages 9–18 • Beginner to Advanced Logic",
      title: "Python Programming & Problem Solving",
      subtitle:
        "Turn screen time into real software engineering skills—students write clean Python code, build games, and automate tasks from day one.",
      techStack: ["Python 3", "Algorithms", "Data Structures", "OOP", "API & Automation"],
      modules: [
        {
          stage: "Level 1: Python Core & Logic",
          topics:
            "Variables, data types, conditionals, loops, string manipulation, and interactive console games.",
        },
        {
          stage: "Level 2: Functions, Lists & Dictionaries",
          topics:
            "Modular functions, lists, tuples, dictionaries, file handling, and algorithmic problem-solving challenges.",
        },
        {
          stage: "Level 3: OOP & Capstone Portfolio",
          topics:
            "Object-oriented programming, APIs, GUI/Tkinter apps, and a complete GitHub project portfolio.",
        },
      ],
      deliverables: [
        "100% hands-on live coding—zero passive video lectures",
        "Independent debugging and computational thinking skills",
        "Verified GitHub repository of student-built projects",
      ],
    },
    mern: {
      id: "mern",
      badge: "Ages 12–18 • Industry Full-Stack Web Engineering",
      title: "Full-Stack Web Dev (MERN Stack)",
      subtitle:
        "Build, connect, and deploy production-ready full-stack web applications using the exact modern JavaScript stack used by top tech startups.",
      techStack: [
        "HTML5 & CSS3",
        "JavaScript ES6+",
        "React JS",
        "Node.js",
        "Express.js",
        "MongoDB",
      ],
      modules: [
        {
          stage: "Phase 1: Frontend Foundations & React JS",
          topics:
            "Responsive HTML5/Tailwind CSS, modern JavaScript ES6+, React components, props, hooks, and interactive UI state.",
        },
        {
          stage: "Phase 2: Backend APIs with Node & Express",
          topics:
            "RESTful API architecture, Node.js runtime, Express.js routing, middleware, and user authentication.",
        },
        {
          stage: "Phase 3: MongoDB & Live Cloud Deployment",
          topics:
            "NoSQL database modeling with MongoDB, full-stack CRUD integration, and live deployment on Vercel/Render.",
        },
      ],
      deliverables: [
        "Complete end-to-end full-stack web engineering mastery",
        "Real deployed web apps ready for school/university portfolios",
        "Clean Git & VS Code developer workflow from day one",
      ],
    },
  };

  const whyChooseUs = [
    {
      icon: <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
      title: "Strict 1-on-1 Live Mentorship",
      desc: "One student, one dedicated mentor. Every lesson adapts immediately to your child's school topics, pace, and questions.",
    },
    {
      icon: <BookOpen className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />,
      title: "UK, Canada & India Board Aligned",
      desc: "Structured around UK National Curriculum, Canadian K–12 standards, Indian CBSE/ICSE, and US Common Core in Maths, Science & English.",
    },
    {
      icon: <Code2 className="w-6 h-6 text-amber-600 dark:text-amber-400" />,
      title: "Real Python & MERN Stack Projects",
      desc: "Coding students don't just drag blocks—they write real Python and full-stack React, Node, Express & MongoDB web apps.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
      title: "Flexible Month-to-Month Plans",
      desc: "Simple monthly scheduling without heavy upfront lock-ins—easy to reschedule around school holidays and family routines.",
    },
    {
      icon: <MessageSquare className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />,
      title: "Direct Parent Progress Loop",
      desc: "Receive honest skill feedback right after the free trial plus regular milestone updates so you always see clear progress.",
    },
    {
      icon: <Clock className="w-6 h-6 text-amber-600 dark:text-amber-400" />,
      title: "Global & IST Time-Zone Slots",
      desc: "After-school weekday and weekend windows tailored for families across UK, Canada, USA, UAE, Australia, Singapore & India.",
    },
  ];

  const demoSteps = [
    {
      num: "01",
      title: "Pick Subject & 30-Min Window",
      desc: "Choose Maths, Science, English, Python, or MERN Web Dev along with your preferred time. We confirm your Google Meet link on WhatsApp.",
    },
    {
      num: "02",
      title: "Simple Laptop or Tablet Setup",
      desc: "Join from a laptop/desktop (or tablet for Academics) with a working mic, camera, and stable internet—no complex setup needed.",
    },
    {
      num: "03",
      title: "Live 1-on-1 Interactive Lesson",
      desc: "Your child works through a real curriculum skill or writes working Python / React code live with the mentor.",
    },
    {
      num: "04",
      title: "Parent Observation Welcome",
      desc: "Join the opening and closing 5 minutes to observe our teaching clarity firsthand and share your child's academic or coding goals.",
    },
    {
      num: "05",
      title: "Diagnostic Skill Mapping",
      desc: "We pinpoint conceptual strengths and any foundational gaps to recommend the exact starting module and weekly pace.",
    },
    {
      num: "06",
      title: "Custom Roadmap, Zero Pressure",
      desc: "Receive a clear post-session summary and suggested study plan—enrol only if you and your child love the learning experience.",
    },
  ];

  const parentCommitments = [
    {
      badge: "Academic + Tech Under One Roof",
      title: "Core School Subjects & Future-Ready Coding",
      desc: "Whether your child needs stronger grades in Maths, Science & English or wants to build full-stack MERN & Python projects, every track follows a clear roadmap.",
    },
    {
      badge: "Diagnostic First",
      title: "Tailored to Your Child's Exact Grade & Board",
      desc: "Every learner starts with a live 30-minute diagnostic session so lessons match their exact UK Year, Canadian Grade, Indian Board, or international school syllabus.",
    },
    {
      badge: "Registered & Accountable",
      title: "Founder-Led Quality & Clear Updates",
      desc: "PB7 Learniverse is a registered Indian MSME ed-tech venture committed to punctual sessions, transparent parent communication, and measurable results.",
    },
  ];

  const faqs = [
    {
      q: "Which subjects and grade levels do you cover?",
      a: "We offer 1-on-1 live classes in School Mathematics (Reception/JK to Year 13 / Grade 12), Science (Biology, Chemistry & Physics for Grades 1–12), English & Language Arts (Reception/JK to Year 13 / Grade 12), Python Programming (ages 9–18), and Full-Stack MERN Web Development (ages 12–18).",
    },
    {
      q: "Which countries and school curricula do you support?",
      a: "We teach students across the UK, Canada, USA, India, UAE, Australia, Singapore, and New Zealand—aligned with UK National Curriculum (11+, SATs, GCSE, A-Level), Canadian Provincial K–12, Indian CBSE/ICSE/ISC, US Common Core, and IB.",
    },
    {
      q: "What technologies are taught in the Web Development track?",
      a: "Students learn modern full-stack web engineering using the MERN Stack: HTML5, CSS3/Tailwind, JavaScript (ES6+), React JS, Node.js, Express.js, and MongoDB—building and deploying live web applications.",
    },
    {
      q: "Is the 30-minute trial assessment completely free?",
      a: "Yes—100% free with no payment required and zero obligation to enrol. It includes a live 1-on-1 mini-lesson plus a 5-minute parent feedback session.",
    },
    {
      q: "Does the website work smoothly on mobile, tablet, laptop, and PC?",
      a: "Yes, both our platform and live Google Meet classes are optimised for mobile phones, iPads/tablets (great for Maths & English), and laptops/PCs (recommended for Python & MERN coding).",
    },
  ];

  const currentTrack = curriculumTracks[activeTrack];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans antialiased transition-colors duration-300 overflow-x-hidden">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-24 flex items-center justify-between gap-3">
          <a href="#" className="flex items-center gap-3 sm:gap-3.5 min-w-0">
            <BrandLogo size="md" />
            <div className="truncate">
              <span className="text-base sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white block leading-none">
                PB7 <span className="text-blue-700 dark:text-cyan-400">LEARNIVERSE</span>
              </span>
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-widest uppercase text-cyan-700 dark:text-amber-400 block mt-1 sm:mt-1.5">
                Learn • Create • Grow
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-600 dark:text-slate-300">
            <a href="#programs" className="hover:text-blue-700 dark:hover:text-cyan-400 transition">
              Subjects & Tech
            </a>
            <a href="#why-us" className="hover:text-blue-700 dark:hover:text-cyan-400 transition">
              Why PB7
            </a>
            <a
              href="#demo-process"
              className="hover:text-blue-700 dark:hover:text-cyan-400 transition"
            >
              How It Works
            </a>
            <a
              href="#commitments"
              className="hover:text-blue-700 dark:hover:text-cyan-400 transition"
            >
              Parent Promise
            </a>
            <a href="#faq" className="hover:text-blue-700 dark:hover:text-cyan-400 transition">
              FAQ
            </a>
          </nav>

          {/* Right Controls: Dark Mode Moon Button + CTA + Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-800 text-slate-700 dark:text-amber-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <a
              href="#book-demo"
              className="hidden sm:inline-flex bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-semibold px-4 lg:px-5 py-2.5 rounded-xl text-xs lg:text-sm shadow-sm transition items-center gap-2"
            >
              Book Free Trial <ArrowRight className="w-4 h-4" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-5 space-y-3 shadow-lg">
            <a
              href="#programs"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-slate-700 dark:text-slate-200"
            >
              Subjects & Tech Stack
            </a>
            <a
              href="#why-us"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-slate-700 dark:text-slate-200"
            >
              Why PB7
            </a>
            <a
              href="#demo-process"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-slate-700 dark:text-slate-200"
            >
              How It Works
            </a>
            <a
              href="#commitments"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-slate-700 dark:text-slate-200"
            >
              Parent Promise
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-slate-700 dark:text-slate-200"
            >
              FAQ
            </a>
            <a
              href="#book-demo"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center bg-blue-700 text-white font-bold py-3.5 rounded-xl text-sm mt-2"
            >
              Book Free 30-Min Trial
            </a>
          </div>
        )}
      </header>

      {/* Split Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/75 via-white to-slate-50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-950 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-slate-200/70 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 dark:bg-blue-950/90 border border-blue-200/60 dark:border-blue-800 text-blue-800 dark:text-cyan-300 text-[11px] sm:text-xs font-bold tracking-wide mb-5 sm:mb-6">
                <Globe className="w-3.5 h-3.5 shrink-0" />
                <span>1-ON-1 LIVE MENTORSHIP • UK • CANADA • USA • INDIA • UAE • AU</span>
              </div>

              <h1 className="text-3xl sm:text-5xl xl:text-[54px] font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.14] mb-5 sm:mb-6">
                1-on-1{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-cyan-600 dark:from-cyan-400 dark:to-amber-300">
                  Academics & Full-Stack Coding
                </span>{" "}
                built for curious young minds.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mb-7">
                Personalised live online sessions in{" "}
                <strong className="text-slate-900 dark:text-white">Maths, Science & English</strong>{" "}
                (UK, Canadian & Indian K–12 aligned) alongside hands-on{" "}
                <strong className="text-slate-900 dark:text-white">
                  Python & MERN Stack Web Development
                </strong>
                —from Reception/JK to Year 13 / Grade 12.
              </p>

              {/* Tech & Subject Stack Pills */}
              <div className="flex flex-wrap gap-2 mb-8">
                {[
                  "Maths",
                  "Science",
                  "English",
                  "Python",
                  "React JS",
                  "Node.js",
                  "Express",
                  "MongoDB",
                ].map((pill) => (
                  <span
                    key={pill}
                    className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 shadow-2xs"
                  >
                    {pill}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3.5 sm:gap-4 mb-10">
                <a
                  href="#book-demo"
                  className="bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-bold px-7 sm:px-8 py-4 rounded-xl text-sm sm:text-base shadow-md hover:shadow-lg transition text-center flex items-center justify-center gap-2"
                >
                  Book Free 30-Min Trial <ArrowRight className="w-5 h-5" />
                </a>
                <a
                  href="#programs"
                  className="bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-700 font-bold px-7 sm:px-8 py-4 rounded-xl text-sm sm:text-base transition text-center"
                >
                  Explore Subjects & Stack
                </a>
              </div>

              <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-6 border-t border-slate-200/80 dark:border-slate-800">
                <div>
                  <p className="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                    JK – Gr 12
                  </p>
                  <p className="text-[11px] sm:text-sm text-slate-500 dark:text-slate-400">
                    Reception to Year 13
                  </p>
                </div>
                <div>
                  <p className="text-lg sm:text-2xl font-extrabold text-blue-700 dark:text-cyan-400">
                    1-on-1
                  </p>
                  <p className="text-[11px] sm:text-sm text-slate-500 dark:text-slate-400">
                    Dedicated live mentor
                  </p>
                </div>
                <div>
                  <p className="text-lg sm:text-2xl font-extrabold text-cyan-700 dark:text-amber-400">
                    8+ Countries
                  </p>
                  <p className="text-[11px] sm:text-sm text-slate-500 dark:text-slate-400">
                    Global & Indian boards
                  </p>
                </div>
              </div>
            </div>

            {/* Right Interactive Blueprint Card */}
            <div className="lg:col-span-5">
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-xl p-5 sm:p-8 relative">
                <div className="flex items-center justify-between pb-5 mb-6 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                      PB7 Learniverse Blueprint
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-0.5">
                      Learn • Create • Grow
                    </h3>
                  </div>
                  <BrandLogo size="sm" />
                </div>

                <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white p-5 sm:p-6 mb-6 border border-slate-800">
                  <div className="flex items-center justify-between text-xs text-cyan-300 font-semibold mb-4">
                    <span className="flex items-center gap-1.5">
                      <Laptop className="w-4 h-4 shrink-0" /> Live 1-on-1 Google Meet
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px]">
                      Global Ready
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed">
                    "Strong school fundamentals meet real-world software engineering—students master
                    syllabus topics and deploy live MERN & Python projects."
                  </p>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="bg-white/10 rounded-xl p-3">
                      <span className="text-amber-400 font-bold block">School Core</span>
                      <span className="text-slate-200">Maths • Science • English</span>
                    </div>
                    <div className="bg-white/10 rounded-xl p-3">
                      <span className="text-cyan-300 font-bold block">Tech Engineering</span>
                      <span className="text-slate-200">Python & Full MERN Stack</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-blue-50/70 dark:bg-slate-800/80 border border-blue-100 dark:border-slate-700">
                    <div className="flex items-center gap-3">
                      <Sparkles className="w-5 h-5 text-blue-700 dark:text-cyan-400 shrink-0" />
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                          Skill-by-Skill Mapping
                        </p>
                        <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400">
                          UK, Canadian & Indian syllabus fit
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] sm:text-xs font-bold text-blue-700 dark:text-cyan-400">
                      Personalised
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-amber-50/70 dark:bg-slate-800/80 border border-amber-100 dark:border-slate-700">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                          Parent Progress Reports
                        </p>
                        <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400">
                          Clear feedback after sessions
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] sm:text-xs font-bold text-amber-700 dark:text-amber-400">
                      Transparent
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Country Global Strip (UK, Canada, USA, India, UAE, Australia, Singapore, NZ) */}
      <section className="bg-white dark:bg-slate-900 py-8 border-b border-slate-200/80 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-5">
            Supporting Students & Curricula Across 8+ Countries
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 sm:gap-3">
            {countriesSupported.map((c) => (
              <div
                key={c.name}
                className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700 text-center"
              >
                <span className="text-lg block leading-none mb-1">{c.flag}</span>
                <p className="text-xs font-extrabold text-slate-800 dark:text-slate-100">
                  {c.name}
                </p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">{c.board}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 5-Track Curriculum & Tech Stack Explorer */}
      <section id="programs" className="py-16 sm:py-20 bg-slate-50 dark:bg-slate-950 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-700 dark:text-cyan-400">
              Interactive Curriculum & Tech Stack
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2 mb-4">
              Five focused 1-on-1 tracks across Academics & Coding.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Switch between subjects below to view stage-by-stage topics, technologies covered, and
              what your child achieves.
            </p>
          </div>

          {/* 5 Track Switcher Tabs (Scrollable/Wrapped cleanly on Mobile & Tablet) */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-10">
            <button
              onClick={() => setActiveTrack("maths")}
              className={`px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition border cursor-pointer ${
                activeTrack === "maths"
                  ? "bg-blue-700 text-white border-blue-700 shadow-sm"
                  : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-blue-400"
              }`}
            >
              <Calculator className="w-4 h-4" /> Maths
            </button>

            <button
              onClick={() => setActiveTrack("science")}
              className={`px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition border cursor-pointer ${
                activeTrack === "science"
                  ? "bg-blue-700 text-white border-blue-700 shadow-sm"
                  : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-blue-400"
              }`}
            >
              <FlaskConical className="w-4 h-4" /> Science
            </button>

            <button
              onClick={() => setActiveTrack("english")}
              className={`px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition border cursor-pointer ${
                activeTrack === "english"
                  ? "bg-blue-700 text-white border-blue-700 shadow-sm"
                  : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-blue-400"
              }`}
            >
              <Languages className="w-4 h-4" /> English
            </button>

            <button
              onClick={() => setActiveTrack("python")}
              className={`px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition border cursor-pointer ${
                activeTrack === "python"
                  ? "bg-blue-700 text-white border-blue-700 shadow-sm"
                  : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-blue-400"
              }`}
            >
              <Terminal className="w-4 h-4" /> Python Coding
            </button>

            <button
              onClick={() => setActiveTrack("mern")}
              className={`px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition border cursor-pointer ${
                activeTrack === "mern"
                  ? "bg-blue-700 text-white border-blue-700 shadow-sm"
                  : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-blue-400"
              }`}
            >
              <Code2 className="w-4 h-4" /> Web Dev (MERN Stack)
            </button>
          </div>

          {/* Active Track Detail Card */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-5 sm:p-8 lg:p-10">
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5">
                <span className="inline-block text-xs font-bold text-blue-700 dark:text-cyan-300 bg-blue-50 dark:bg-blue-950/80 px-3 py-1 rounded-full mb-4">
                  {currentTrack.badge}
                </span>
                <h3 className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-3">
                  {currentTrack.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                  {currentTrack.subtitle}
                </p>

                <div className="mb-6">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">
                    Core Focus & Technologies
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {currentTrack.techStack.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-lg bg-slate-900 dark:bg-slate-800 border border-slate-700 text-amber-300 text-xs font-bold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5 mb-8">
                  {currentTrack.deliverables.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => selectTrackAndScroll(currentTrack.title)}
                  className="w-full sm:w-auto bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                >
                  Book Free Trial for {currentTrack.title} <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  Stage-by-Stage Progression
                </p>
                {currentTrack.modules.map((mod, idx) => (
                  <div
                    key={idx}
                    className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80"
                  >
                    <p className="text-sm font-extrabold text-blue-800 dark:text-cyan-300 mb-1">
                      {mod.stage}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {mod.topics}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instant 3-Step Demo Booking Section */}
      <section
        id="book-demo"
        className="py-16 sm:py-20 bg-white dark:bg-slate-900 border-y border-slate-200/80 dark:border-slate-800 transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
                Free 30-Minute Trial
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2 mb-4">
                Reserve a 1-on-1 assessment in 3 simple steps.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
                Experience how your child responds to live 1-on-1 mentoring before making any
                commitment. Choose your preferred window and we will share your Google Meet link on
                WhatsApp.
              </p>

              <div className="bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-700 p-5 sm:p-6 mb-6">
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-4">
                  Included in Your Free 30-Min Session
                </h3>
                <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-200">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-700 dark:text-cyan-400 shrink-0 mt-0.5" />
                    <span>Live 1-on-1 mini-lesson tailored to your child's year/grade</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-700 dark:text-cyan-400 shrink-0 mt-0.5" />
                    <span>Friendly diagnostic check to map strengths and skill gaps</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-700 dark:text-cyan-400 shrink-0 mt-0.5" />
                    <span>Personalised weekly learning plan and syllabus recommendation</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-700 dark:text-cyan-400 shrink-0 mt-0.5" />
                    <span>5-minute parent Q&A and honest feedback wrap-up</span>
                  </li>
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-blue-50/70 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-800 dark:text-cyan-300 mb-1">
                  Global & IST Time-Zone Friendly
                </p>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  We schedule trial and regular slots across UK (GMT/BST), Canada & US (EST/PST),
                  India (IST), UAE (GST), Singapore (SGT), and Australia (AEST).
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white dark:bg-slate-950 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-lg p-5 sm:p-8 lg:p-10">
                <div className="grid grid-cols-3 gap-2 pb-6 mb-8 border-b border-slate-100 dark:border-slate-800 text-[11px] sm:text-sm font-bold">
                  <div className="flex items-center gap-1.5 sm:gap-2 text-blue-700 dark:text-cyan-400">
                    <span className="w-6 h-6 rounded-full bg-blue-700 text-white flex items-center justify-center text-xs shrink-0">
                      1
                    </span>
                    <span>Student Details</span>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2 text-blue-700 dark:text-cyan-400">
                    <span className="w-6 h-6 rounded-full bg-blue-700 text-white flex items-center justify-center text-xs shrink-0">
                      2
                    </span>
                    <span>Choose Window</span>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2 text-blue-700 dark:text-cyan-400">
                    <span className="w-6 h-6 rounded-full bg-blue-700 text-white flex items-center justify-center text-xs shrink-0">
                      3
                    </span>
                    <span>Confirm Slot</span>
                  </div>
                </div>

                {submitted ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-2">
                      Trial Booking Ready!
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 text-sm max-w-md mx-auto mb-6">
                      WhatsApp has opened with your session details for{" "}
                      <strong>{formData.studentName}</strong>. Send the pre-filled message to
                      confirm your Google Meet invite right away.
                    </p>
                    <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-4 text-left text-xs text-slate-700 dark:text-slate-200 max-w-md mx-auto mb-6 space-y-1.5 border border-slate-200 dark:border-slate-800">
                      <p>
                        <strong>Subject / Track:</strong> {formData.subject}
                      </p>
                      <p>
                        <strong>Curriculum:</strong> {formData.curriculum}
                      </p>
                      <p>
                        <strong>Date & Window:</strong> {formData.preferredDate} •{" "}
                        {formData.preferredSlot}
                      </p>
                      <p>
                        <strong>Parent WhatsApp:</strong> {formData.countryCode}{" "}
                        {formData.parentPhone}
                      </p>
                    </div>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="text-sm font-bold text-blue-700 dark:text-cyan-400 hover:underline cursor-pointer"
                    >
                      Edit details or book for another student
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleBookingSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                          Student Name *
                        </label>
                        <input
                          type="text"
                          name="studentName"
                          required
                          value={formData.studentName}
                          onChange={handleChange}
                          placeholder="Enter student's name"
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                          Student Year / Grade *
                        </label>
                        <select
                          name="studentGrade"
                          required
                          value={formData.studentGrade}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2.5 text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                        >
                          <option value="">Select Year / Grade</option>
                          <option value="Reception / JK – Kindergarten">
                            Reception / JK – Kindergarten
                          </option>
                          <option value="Year 1 / Grade 1">Year 1 / Grade 1</option>
                          <option value="Year 2 / Grade 2">Year 2 / Grade 2</option>
                          <option value="Year 3 / Grade 3">Year 3 / Grade 3</option>
                          <option value="Year 4 / Grade 4">Year 4 / Grade 4</option>
                          <option value="Year 5 / Grade 5">Year 5 / Grade 5</option>
                          <option value="Year 6 / Grade 6">Year 6 / Grade 6</option>
                          <option value="Year 7 / Grade 7">Year 7 / Grade 7</option>
                          <option value="Year 8 / Grade 8">Year 8 / Grade 8</option>
                          <option value="Year 9 / Grade 9">Year 9 / Grade 9</option>
                          <option value="Year 10 / Grade 10">Year 10 / Grade 10</option>
                          <option value="Year 11 / Grade 11">Year 11 / Grade 11</option>
                          <option value="Year 12–13 / Grade 12">Year 12–13 / Grade 12</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                          Parent Name *
                        </label>
                        <input
                          type="text"
                          name="parentName"
                          required
                          value={formData.parentName}
                          onChange={handleChange}
                          placeholder="Parent's full name"
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                          Parent WhatsApp Number *
                        </label>
                        <div className="flex gap-2">
                          <select
                            name="countryCode"
                            value={formData.countryCode}
                            onChange={handleChange}
                            className="rounded-xl border border-slate-300 dark:border-slate-700 px-2.5 py-2.5 text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                          >
                            <option value="+44">🇬🇧 +44</option>
                            <option value="+1">🇨🇦/🇺🇸 +1</option>
                            <option value="+91">🇮🇳 +91</option>
                            <option value="+971">🇦🇪 +971</option>
                            <option value="+61">🇦🇺 +61</option>
                            <option value="+65">🇸🇬 +65</option>
                            <option value="+64">🇳🇿 +64</option>
                          </select>
                          <input
                            type="tel"
                            name="parentPhone"
                            required
                            value={formData.parentPhone}
                            onChange={handleChange}
                            placeholder="Phone number"
                            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                          Subject / Tech Track *
                        </label>
                        <select
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2.5 text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                        >
                          <option value="School Mathematics">School Mathematics</option>
                          <option value="School Science (Biology, Chemistry & Physics)">
                            School Science (Bio / Chem / Phys)
                          </option>
                          <option value="English & Language Arts">English & Language Arts</option>
                          <option value="Python Programming & Problem Solving">
                            Python Programming & Problem Solving
                          </option>
                          <option value="Full-Stack Web Dev (MERN Stack)">
                            Full-Stack Web Dev (MERN Stack)
                          </option>
                          <option value="All-Rounder (Academics + Coding)">
                            All-Rounder (Academics + Coding)
                          </option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                          Curriculum / Country *
                        </label>
                        <select
                          name="curriculum"
                          value={formData.curriculum}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2.5 text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                        >
                          <option value="UK National Curriculum (Reception – Year 13)">
                            🇬🇧 UK (Reception – Year 13 / GCSE)
                          </option>
                          <option value="Canada Provincial Curriculum (JK – Grade 12)">
                            🇨🇦 Canada (JK – Grade 12)
                          </option>
                          <option value="India (CBSE / ICSE / ISC)">
                            🇮🇳 India (CBSE / ICSE / ISC)
                          </option>
                          <option value="USA (Common Core / AP)">🇺🇸 USA (Common Core / AP)</option>
                          <option value="UAE (IB / British / CBSE)">
                            🇦🇪 UAE (IB / British / CBSE)
                          </option>
                          <option value="Australia (ACARA)">🇦🇺 Australia (ACARA)</option>
                          <option value="Singapore / New Zealand">
                            🇸🇬/🇳🇿 Singapore & New Zealand
                          </option>
                        </select>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                          Preferred Date *
                        </label>
                        <input
                          type="date"
                          name="preferredDate"
                          required
                          value={formData.preferredDate}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                          Preferred Window (Your Local Time) *
                        </label>
                        <select
                          name="preferredSlot"
                          required
                          value={formData.preferredSlot}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2.5 text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                        >
                          <option value="">Select 30-Min Window</option>
                          <option value="Morning (9:00 AM – 12:00 PM)">
                            Morning (9:00 AM – 12:00 PM)
                          </option>
                          <option value="After School (3:30 PM – 5:30 PM)">
                            After School (3:30 PM – 5:30 PM)
                          </option>
                          <option value="Evening (5:30 PM – 8:30 PM)">
                            Evening (5:30 PM – 8:30 PM)
                          </option>
                          <option value="Weekend Flexible">Weekend Flexible</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                        Topics or Goals for the Session (Optional)
                      </label>
                      <textarea
                        name="notes"
                        rows="2"
                        value={formData.notes}
                        onChange={handleChange}
                        placeholder="Mention specific topics in Maths, Science, English, or coding goals (Python / MERN Stack)..."
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>

                    <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400 cursor-pointer">
                      <input
                        type="checkbox"
                        name="consent"
                        required
                        checked={formData.consent}
                        onChange={handleChange}
                        className="mt-0.5 rounded border-slate-300 dark:border-slate-700 text-blue-700 focus:ring-blue-600"
                      />
                      <span>
                        I confirm that I am a parent or legal guardian (18+) booking this free
                        30-minute assessment session for a student under my care.
                      </span>
                    </label>

                    <button
                      type="submit"
                      className="w-full bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-bold py-4 rounded-xl text-sm sm:text-base shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
                    >
                      Book Free Trial via WhatsApp <ArrowRight className="w-5 h-5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose PB7 Learniverse */}
      <section id="why-us" className="py-16 sm:py-20 bg-slate-50 dark:bg-slate-950 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-700 dark:text-cyan-400">
              Why Families Choose PB7 Learniverse
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2 mb-4">
              Personalised mentoring built for real capability.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-7 shadow-2xs hover:shadow-md transition"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-5">
                  {item.icon}
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6-Step Demo Process */}
      <section
        id="demo-process"
        className="py-16 sm:py-20 bg-white dark:bg-slate-900 border-y border-slate-200/80 dark:border-slate-800 transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
              How the Trial Works
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2 mb-4">
              From booking your slot to receiving a custom learning plan.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {demoSteps.map((step, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 p-6 sm:p-7 relative"
              >
                <span className="text-3xl font-black text-blue-700/20 dark:text-cyan-400/25 block mb-3">
                  {step.num}
                </span>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Parent Promise / Learning Pillars */}
      <section
        id="commitments"
        className="py-16 sm:py-20 bg-slate-50 dark:bg-slate-950 transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-700 dark:text-cyan-400">
              Our Commitment to Parents
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2 mb-4">
              What you can expect from session one.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
            {parentCommitments.map((item, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-6 sm:p-7 shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-950/80 px-3 py-1 rounded-full mb-4">
                    {item.badge}
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section
        id="faq"
        className="py-16 sm:py-20 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 transition-colors"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
              Frequently Asked Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-2">
              Answers to what parents ask before booking.
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/60 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-slate-900 dark:text-white text-sm sm:text-base cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 dark:text-slate-400 shrink-0 transition-transform ${
                      openFaq === idx ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-5 sm:px-6 pb-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200/60 dark:border-slate-700/70 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-14 sm:py-16 bg-gradient-to-r from-blue-800 via-blue-700 to-cyan-700 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-4xl font-extrabold mb-4">
            Ready to book your child's free 1-on-1 trial?
          </h2>
          <p className="text-blue-100 max-w-2xl mx-auto mb-8 text-sm sm:text-lg">
            Reserve a 30-minute assessment in Maths, Science, English, Python, or MERN Stack Web
            Development—no upfront payment and no commitment.
          </p>
          <div className="flex flex-col sm:flex-row gap-3.5 sm:gap-4 justify-center">
            <a
              href="#book-demo"
              className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold px-8 py-4 rounded-xl text-sm sm:text-base shadow-md transition"
            >
              Book Free 30-Min Trial
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                "Hi PB7 Learniverse! I'd like to enquire about 1-on-1 online classes."
              )}`}
              target="_blank"
              rel="noreferrer"
              className="bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold px-8 py-4 rounded-xl text-sm sm:text-base transition flex items-center justify-center gap-2"
            >
              <PhoneCall className="w-4 h-4" /> Message on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Clean Corporate Footer */}
      <footer className="bg-slate-950 text-slate-400 py-14 text-sm border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-10 pb-10 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <BrandLogo size="sm" />
              <div>
                <span className="text-base font-extrabold text-white block leading-none">
                  PB7 LEARNIVERSE
                </span>
                <span className="text-[10px] tracking-widest uppercase text-cyan-400 block mt-1">
                  Learn • Create • Grow
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Personalised 1-on-1 live online mentorship in Maths, Science, English (UK, Canada,
              India & Global aligned), Python Programming, and Full-Stack MERN Web Development.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Subjects & Tech Tracks
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#programs" className="hover:text-white transition">
                  School Mathematics, Science & English
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-white transition">
                  Python Programming & Logic
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-white transition">
                  Full-Stack Web Dev (MERN Stack)
                </a>
              </li>
              <li>
                <a href="#book-demo" className="hover:text-white transition">
                  Book Free 30-Min Trial
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Contact & Registration
            </h4>
            <ul className="space-y-2 text-xs">
              <li>WhatsApp: +91 96742 76324</li>
              <li>Email: {CONTACT_EMAIL}</li>
              <li>Registered MSME (Govt. of India): {UDYAM_REG}</li>
              <li>Location: Bally, Howrah, West Bengal, India</li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} PB7 LEARNIVERSE. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              onClick={() => setLegalModal("privacy")}
              className="hover:text-slate-300 transition flex items-center gap-1 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" /> Privacy Policy
            </button>
            <button
              onClick={() => setLegalModal("terms")}
              className="hover:text-slate-300 transition flex items-center gap-1 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" /> Terms of Service
            </button>
          </div>
        </div>
      </footer>

      {/* Privacy & Terms Modal */}
      {legalModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {legalModal === "privacy" ? "Privacy Policy" : "Terms of Service"}
              </h3>
              <button
                onClick={() => setLegalModal(null)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {legalModal === "privacy" ? (
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-3 leading-relaxed">
                <p>
                  <strong>PB7 LEARNIVERSE</strong> (MSME Reg: {UDYAM_REG}) collects parent and
                  student contact information solely to schedule and deliver 1-on-1 online
                  educational sessions via Google Meet and WhatsApp.
                </p>
                <p>
                  We never sell, rent, or share student or parent data with third-party marketers.
                  Parents may request deletion of their contact records at any time by emailing{" "}
                  <strong>{CONTACT_EMAIL}</strong>.
                </p>
              </div>
            ) : (
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-3 leading-relaxed">
                <p>
                  All trial assessments are complimentary 30-minute sessions booked by a parent or
                  legal guardian (18+). Regular 1-on-1 monthly packages are scheduled mutually
                  across agreed time zones.
                </p>
                <p>
                  Rescheduling requests made at least 12 hours prior to a scheduled class are
                  accommodated at no additional charge. For support, contact{" "}
                  <strong>{CONTACT_EMAIL}</strong>.
                </p>
              </div>
            )}
            <button
              onClick={() => setLegalModal(null)}
              className="mt-6 w-full py-2.5 rounded-xl bg-slate-900 dark:bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 transition cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}