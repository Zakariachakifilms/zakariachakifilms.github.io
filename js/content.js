/* ============================================================
   كل محتوى الموقع (غير الأعمال) هون. الأعمال بملف works.js
   All site content (except the works list, which is in works.js)
   ============================================================ */

/* Contact links — leave "" to hide */
window.SITE = {
  instagram: "zakaria_chaki",
  phone: "971568276847",    // international, digits only
  whatsapp: "971568276847", // international, digits only
  email: "info.zakariachaki@gmail.com",
  tiktok: "",
  youtube: "",
  linkedin: "https://www.linkedin.com/in/zakariachaki"
};

/* Work categories (order = order of the filter buttons) */
window.CATEGORIES = [
  { id: "all",        en: "All",                  ar: "الكل" },
  { id: "commercial", en: "Commercial & B-roll",  ar: "إعلانات وبي رول" },
  { id: "interview",  en: "Interviews & social",  ar: "مقابلات وسوشال" },
  { id: "events",     en: "Events",               ar: "فعاليات" },
  { id: "motion",     en: "Motion graphics",      ar: "موشن جرافيك" },
  { id: "food",       en: "Food & restaurants",   ar: "مطاعم وأكل" },
  { id: "occasions",  en: "Occasions",            ar: "مناسبات" }
];

/* What I did on each work — use these ids in works.js "role" */
window.ROLES = {
  production: { en: "Our production",        ar: "من إنتاجنا" },
  filming:    { en: "Filmed by us",          ar: "تصويرنا" },
  both:       { en: "Filming & editing",     ar: "تصوير ومونتاج" },
  editing:    { en: "Editing",               ar: "مونتاج" },
  motion:     { en: "Motion design",         ar: "موشن جرافيك" }
};

/* Skills — draft list, replace with yours */
window.SKILLS = [
  { en: ["Directing & creative ideas", "Concepts, scripts and the idea behind every frame."],
    ar: ["الإخراج والأفكار الإبداعية", "الفكرة، السكربت، والمعنى ورا كل لقطة."] },
  { en: ["Cinematography", "Camera, light and movement on set."],
    ar: ["التصوير السينمائي", "الكاميرا والإضاءة والحركة بموقع التصوير."] },
  { en: ["Editing", "Rhythm, story and cuts that feel right."],
    ar: ["المونتاج", "إيقاع وقصة وقص بيرتاح عليه الإحساس."] },
  { en: ["Colour grading", "A look that belongs to the film."],
    ar: ["التلوين", "لون بيعطي كل فيلم هويته."] },
  { en: ["Motion graphics", "Titles, logos and animated type."],
    ar: ["الموشن جرافيك", "عناوين ولوغوهات ونصوص متحركة."] },
  { en: ["Social content", "Reels and stories made for the scroll."],
    ar: ["محتوى السوشال", "ريلز وستوريز معمولة لتوقّف السكرول."] }
];

/* Quotes — English + Arabic. Draft lines, rewrite freely. */
window.QUOTES = [
  null, // spot 1 (before Work): removed by request, Dec 19
  { en: "Come see what the screen doesn't show.", ar: "تعال تشوف اللي ما تشوفه في الشاشة." }, // green band before BTS
  null  // spot 3 (before Contact): removed by request, Dec 19
];

/* Behind the scenes — type "image" or "video"; empty src = placeholder */
/* Top 5 on the home page, in this order (work ids from works.js) */
window.TOP = [
  "n03-onplan-x-imtiaz",
  "25-boat-show-21-nov-2025-highlight",
  "34-khalid-alnaqbi-12-nov-2025-why-sony",
  "26-boat-show-sami-selio",             // temporary, until "Padel — Onplan" is uploaded
  "63-zero-emission-motion-graphic-d1"   // temporary, until "Amr workshop" is uploaded
];

window.BTS = [
  { type: "video", src: "media/bts-chef.mp4", poster: "media/bts-chef.jpg", en: "In the kitchen — behind the scenes", ar: "خلف الكواليس — في المطبخ" },
  { type: "video", fmt: "h", src: "media/works/05-mo-162-graphia-team-bts-d2-with-robovoic.mp4", en: "Graphia — team BTS", ar: "Graphia — كواليس الفريق" },
  { type: "image", src: "", en: "Light & gear", ar: "الإضاءة والمعدات" }
];

/* Clients & collaborators (taken from the project names — check and edit) */
window.CLIENTS = [
  "Onplan Real Estate", "Signature", "Luna Bites", "Barq Emirates", "British Council", "Claro", "Strata",
  "Alef", "Maan", "Graphia", "Clinica", "ALM", "AME", "QTZ", "LTS KAE Derma", "NOVOME",
  "Sandro", "Chainex", "Motory", "Suzuki", "M&S Café", "Zozo Restaurant", "UNIMATE",
  "Boat Show", "Ammar Darwish", "Khalid Alnaqbi", "Rashid Alnaqbi", "Majid Al Shamsi",
  "Dr Awad", "Dr Danyah", "Dr Randa", "Dr Barq"
];

/* Arabic translation of the fixed texts (English is in index.html) */
window.AR = {
  "nav.work": "الأعمال", "nav.skills": "المهارات", "nav.bts": "الكواليس", "nav.clients": "العملاء", "nav.contact": "تواصل",
  "hero.kicker": "صانع أفلام · مدير إبداعي · صانع محتوى",
  "hero.title": "ابن صناعة الأفلام والأفكار الإبداعية.",
  "hero.welcome": "نوّرت… في عالم تولد فيه الفكرة قبل أي مشهد.",
  "hero.reel": "شغّل الفيلم", "hero.cta1": "شوف الأعمال",
  "work.title": "الأعمال", "work.more": "عرض المزيد",
  "skills.title": "المهارات", "skills.lede": "كل فيديو شفته، انصنع لأننا سمعنا عميلنا قبل ما نتكلم.",
  "bts.title": "الكواليس", 
    "clients.title": "عملاء وشركاء", "clients.lede": "آمنوا بنا قبل أن نحكي الفكرة.",
  "contact.title": "عندك فكرة؟ خلّينا نصوّرها.",
  "contact.lede": "ابعتلي فكرتك، وبرجعلك بخطة إبداعية وقائمة لقطات وسعر.",
  "qr.title": "كل روابطي بمسحة وحدة", "qr.text": "وجّه كاميرا موبايلك على الرمز، أو اضغط هون.",
  "foot.top": "للأعلى ↑", "foot.line": "انتهى العرض… والإبداع ما ينتهي."
};
