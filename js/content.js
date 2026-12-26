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

/* Hashtag filters (order = order of the buttons). Put the ids in each work's "tags" in works.js */
window.TAGS = [
  { id: "all",             en: "#All",                ar: "#الكل" },
  { id: "filming-editing", en: "#Filming and editing", ar: "#تصوير_ومونتاج" },
  { id: "editing",         en: "#Editing",            ar: "#مونتاج" },
  { id: "filming",         en: "#Filming",            ar: "#تصوير" },
  { id: "motion",          en: "#Motion graphic",     ar: "#موشن_جرافيك" },
  { id: "interview",       en: "#Interview-style",    ar: "#مقابلات" },
  { id: "highlight",       en: "#Highlight",          ar: "#هايلايت" },
  { id: "ads",             en: "#Ads & companies",    ar: "#إعلانات_وشركات" },
  { id: "event",           en: "#Event",              ar: "#فعاليات" },
  { id: "design",          en: "#Design and photo",   ar: "#تصميم_وتصوير" }
];

/* What I did on each work — use these ids in works.js "role" */
window.ROLES = {
  production: { en: "Our production",        ar: "من إنتاجنا" },
  filming:    { en: "Filmed by us",          ar: "تصويرنا" },
  both:       { en: "Filming & editing",     ar: "تصوير ومونتاج" },
  editing:    { en: "Editing",               ar: "مونتاج" },
  motion:     { en: "Motion design",         ar: "موشن جرافيك" }
};

/* Skills — icon: directing | camera | edit | color | motion | social */
window.SKILLS = [
  { icon: "directing", en: ["Directing & creative ideas", "Concepts, scripts and the idea behind every frame."],
    ar: ["الإخراج والأفكار الإبداعية", "الفكرة، السكربت، والمعنى ورا كل لقطة."] },
  { icon: "camera", en: ["Cinematography", "Camera, light and movement on set."],
    ar: ["التصوير السينمائي", "الكاميرا والإضاءة والحركة بموقع التصوير."] },
  { icon: "edit", en: ["Editing", "Rhythm, story and cuts that feel right."],
    ar: ["المونتاج", "إيقاع وقصة وقص بيرتاح عليه الإحساس."] },
  { icon: "color", en: ["Colour grading", "A look that belongs to the film."],
    ar: ["التلوين", "لون بيعطي كل فيلم هويته."] },
  { icon: "motion", en: ["Motion graphics", "Titles, logos and animated type."],
    ar: ["الموشن جرافيك", "عناوين ولوغوهات ونصوص متحركة."] },
  { icon: "social", en: ["Social content", "Reels and stories made for the scroll."],
    ar: ["محتوى السوشال", "ريلز وستوريز معمولة لتوقّف السكرول."] }
];

/* Quotes — English + Arabic. Draft lines, rewrite freely. */
window.QUOTES = [
  { en: "Every frame is an idea that found its light.", ar: "كل لقطة فكرةٌ وجدت ضوءها." }, // first thing you meet when you scroll
  { en: "Come see what the screen doesn't show.", ar: "تعال تشوف اللي ما تشوفه في الشاشة." }, // green band before BTS
  null  // spot 3 (before Contact): removed by request, Dec 19
];

/* Behind the scenes — type "image" or "video"; empty src = placeholder */
/* Top 7 on the home page, in this order (work ids from works.js) */
window.TOP = [
  "n03-onplan-x-imtiaz",
  "25-boat-show-21-nov-2025-highlight",
  "34-khalid-alnaqbi-12-nov-2025-why-sony",
  "63-zero-emission-motion-graphic-d1",
  "68-luna-bites-21-may-2025-reel-d1",
  "n01-onplan-ohana-manchester-city",   // temporary, until the 7 are chosen
  "n02-signature-office-highlight"      // temporary
];

window.BTS = [
  { type: "video", src: "media/bts-chef.mp4", poster: "media/bts-chef.jpg", en: "In the kitchen — behind the scenes", ar: "خلف الكواليس — في المطبخ" }
];

/* BTS photos (black & white, 3:4). Each note: from = point on the gear, to = where the label sits,
   both in % of the photo; ax = label anchor (0 start, .5 centre, 1 end), ay = -1 above / 1 below the point */
window.BTS_PHOTOS = [
  { src: "media/bts/on-set-fx6.jpg", notes: [] },
  { src: "media/bts/studio-ronin.jpg", notes: [] },
  { src: "media/bts/kitchen-set.jpg", notes: [] },
  { src: "media/bts/showroom-gm.jpg", notes: [] }
];
/* Labels removed by request (Dec 26). To bring them back, use these notes:
window.BTS_PHOTOS = [
  { src: "media/bts/on-set-fx6.jpg", notes: [
    { t: "Sony FX6", from: [30, 47], to: [16, 20], ax: .3, ay: -1 },
    { t: "Sachtler tripod", from: [35, 63], to: [14, 82], ax: .2, ay: 1 } ] },
  { src: "media/bts/studio-ronin.jpg", notes: [
    { t: "DJI Ronin", from: [44, 35], to: [24, 17], ax: .4, ay: -1 } ] },
  { src: "media/bts/kitchen-set.jpg", notes: [
    { t: "LED light", from: [38, 18], to: [14, 36], ax: .4, ay: 1 },
    { t: "DJI Ronin", from: [66, 39], to: [88, 22], ax: 1, ay: -1 } ] },
  { src: "media/bts/showroom-gm.jpg", notes: [
    { t: "Sony 24-70mm GM", from: [40, 38], to: [12, 15], ax: 0, ay: -1 },
    { t: "Field monitor", from: [74, 76], to: [30, 86], ax: .5, ay: 1 } ] }
];
*/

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
  "hero.kicker": "نوّرت… في عالم تولد فيه الفكرة قبل أي مشهد.",
  "hero.title": "صانع أفلام، مدير إبداعي وصانع محتوى",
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
