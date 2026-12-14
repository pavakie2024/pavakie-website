// Content for the Pavakie site (mirrors pavakie.com).

// "/#x" links scroll on the home page and navigate home from other pages.
export const NAV = [
  { label: "About", href: "/#about" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Products", href: "/products" },
  { label: "FAQ", href: "/#faq" },
];

export const CONTACT = {
  email: "support@pavakie.com",
  phone: "+91 88703 07764",
  phoneHref: "tel:+918870307764",
  address: "Sri Eshwar Tech Park, Sri Eshwar College of Engineering, Coimbatore - 641 202",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/pavakie/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/pavakie/home/" },
    { label: "X", href: "https://x.com/pavakie" },
  ],
};

export const LEGAL = [
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Accessibility Statement", href: "/accessibility-statement" },
];

export const PARTNERS = [
  { name: "V.E.S. Model Convent", src: "/logos/ves-model-convent.webp" },
  { name: "Indian Public School", src: "/logos/indian-public-school.webp" },
  { name: "Shree Pawan Enterprise & Logistics", src: "/logos/shree-pawan-logistics.webp" },
  { name: "Shri Mahalaxmi Cotton Pressing Factory", src: "/logos/shri-mahalaxmi-cotton.webp" },
];

export const QUESTIONS = ["Leave Policy", "Payroll Dates", "IT Helpdesk", "Travel Claims", "Holiday Calendar"];

export const CAFETERIA = [
  { name: "Veg Thali", orders: 128 },
  { name: "Chicken Biryani", orders: 96 },
  { name: "Salad Bowl", orders: 54 },
  { name: "Fresh Juice", orders: 72 },
];

export const UPDATES = [
  { tag: "Attendance", text: "3 late check-ins flagged for HR review." },
  { tag: "Bus", text: "Route 4 running 8 min late – riders notified." },
  { tag: "Food", text: "Lunch pre-orders close at 11:30 AM." },
];

export const FEATURES = [
  { title: "AI Answer Agent", text: "Employees ask about policies, HR or IT and get instant, accurate answers." },
  { title: "AI Attendance", text: "Face-recognition check-ins with live presence and late-arrival reports." },
  { title: "Bus Tracking", text: "Live location of company buses with ETAs and delay alerts for riders." },
  { title: "Food Pre-ordering", text: "Order cafeteria meals ahead, skip the queue and cut food waste." },
];

export const STEPS = [
  { title: "Plan", sub: "Tell us how you work.", text: "We map your teams, locations, routes and cafeteria to the modules you need." },
  { title: "Set up", sub: "Add people and policies.", text: "Load employee details, HR and IT policies, bus routes and menus into Pavakie EIS." },
  { title: "Launch", sub: "Roll out to employees.", text: "Staff get one app to ask questions, check in, track the bus and order meals." },
  { title: "Improve", sub: "Review and refine.", text: "Use attendance, transport and ordering reports to keep improving with our team." },
];

export const SHOTS = [
  { src: "/images/orbit/orbit-1-bus-tracking--lavender.webp", label: "Bus tracking" },
  { src: "/images/orbit/orbit-2-face-checkin--lavender.webp", label: "Face check-in" },
  { src: "/images/orbit/orbit-3-ai-chat--lavender.webp", label: "AI chat" },
  { src: "/images/orbit/orbit-4-food-preorder--lavender.webp", label: "Food pre-order" },
  { src: "/images/orbit/orbit-5-attendance--lavender.webp", label: "Attendance" },
  { src: "/images/orbit/orbit-6-notifications--lavender.webp", label: "Notifications" },
  { src: "/images/orbit/orbit-7-insights--lavender.webp", label: "Insights" },
];

export const WHY = [
  { title: "One App for All", text: "Answers, attendance, bus tracking and meals in one place instead of separate tools." },
  { title: "Less Waiting", text: "Employees find answers, buses and lunch without queues, calls or follow-ups." },
  { title: "Clear Visibility", text: "Managers see attendance, transport and ordering activity on live dashboards." },
];

export const FAQ_TOPICS = ["All", "Employees", "Modules", "Getting started"];

export const FAQS = [
  {
    topic: "Employees",
    q: "What can employees do in the app?",
    a: "Ask HR, IT and policy questions, check in for attendance, track the office bus and pre-order meals.",
  },
  {
    topic: "Modules",
    q: "What questions can the AI agent answer?",
    a: "Everyday HR, IT and policy questions, such as leave policy, payroll dates, the holiday calendar, travel claims and IT helpdesk requests.",
  },
  {
    topic: "Modules",
    q: "How does AI attendance work?",
    a: "Employees check in with a quick face scan in the app. Managers see live presence and late-arrival reports on a dashboard.",
  },
  {
    topic: "Employees",
    q: "Can employees track the office bus?",
    a: "Yes. They see the bus live on a map with its ETA and get an alert as it nears their stop.",
  },
  {
    topic: "Employees",
    q: "Can employees pre-order cafeteria meals?",
    a: "Yes. They pick from the day's menu before the order cutoff, skip the queue, and the kitchen sees exact counts.",
  },
  {
    topic: "Getting started",
    q: "Do we need to use every module?",
    a: "No. In the planning step we map your teams, locations, routes and cafeteria to the modules you actually need.",
  },
  {
    topic: "Getting started",
    q: "How do we get started?",
    a: "Book a free demo. We'll walk you through the modules and plan a rollout that fits your organisation.",
  },
];

/** Faces shown above the FAQ heading. */
export const FAQ_FACES = ["/images/people/p06.webp", "/images/people/p07.webp", "/images/people/p02.webp"];

export const COUNTRY_CODES = [
  { code: "+91", label: "IN" },
  { code: "+1", label: "US" },
  { code: "+44", label: "GB" },
  { code: "+49", label: "DE" },
  { code: "+33", label: "FR" },
  { code: "+61", label: "AU" },
  { code: "+65", label: "SG" },
  { code: "+971", label: "AE" },
];

export const PRODUCTS = [
  { name: "Craveo", cat: "Ordering", sub: "Food ordering", year: 2026, img: "craveo", text: "A modern preordering system for institutions and restaurants, helping users order ahead and collect without waiting." },
  { name: "Highway Hub", cat: "Ordering", sub: "Travel", year: 2025, img: "highway-hub", text: "A location-aware preordering app that helps travellers find nearby stops, place orders and stay on schedule." },
  { name: "Calcubill", cat: "Business Software", sub: "Business ops", year: 2026, img: "calcubill", text: "An all-in-one business operations platform for billing, management, reporting and daily business control." },
  { name: "Pavakie's ERP", cat: "Business Software", sub: "ERP", year: 2024, img: "pavakie-erp", text: "A comprehensive business management solution for coordinating operations, resources, workflows and reporting." },
  { name: "Safe Exam Browser", cat: "Business Software", sub: "Education security", year: 2025, img: "safe-exam-browser", text: "A secure, ethical browser for students that helps institutions run exams with controlled access and fair usage." },
  { name: "Skill Pro", cat: "Business Software", sub: "Skill assessment", year: 2026, img: "skill-pro", text: "Evaluate and enhance skills with assessments, progress visibility and guided improvement paths." },
  { name: "RedHander", cat: "AI", sub: "Recruitment", year: 2026, img: "redhander", text: "Recruit the right way with AI-supported hiring workflows for screening, evaluation and smarter candidate decisions." },
  { name: "Autocloser", cat: "AI", sub: "Lead management", year: 2025, img: "autocloser", text: "An AI platform that runs campaigns, calls customers and handles all of your lead management." },
  { name: "GPS Tracking", cat: "Transport", sub: "School transport", year: 2026, img: "gps-tracking", text: "Real-time bus tracking for schools and institutions, with live locations, pickup-to-drop-off visibility and instant safety alerts." },
  { name: "SahaBandh", cat: "Inclusion", sub: "Matrimony", year: 2025, img: "matrimony", text: "A matrimony platform designed for accessible, respectful matchmaking for differently-abled people." },
  { name: "NextStep", cat: "Inclusion", sub: "Jobs", year: 2024, img: "job-portal", text: "A job portal for differently-abled people, connecting candidates with inclusive opportunities and simpler applications." },
];
