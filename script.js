// DexTer website — all editable profile data lives here.
const SITE_CONFIG = {
  name: "Mohammad",
  alias: "DexTer",
  xUrl: "https://x.com/Dexterfwc",
  githubUrl: "https://github.com/mmolakaha-debug"
};

const translations = {
  en: {
    navHome:"Home",navAbout:"About",navInterests:"Interests",navProjects:"Projects",navContact:"Contact",
    eyebrow:"PERSONAL SPACE / 2026",hello:"Hey, I'm",alias:"Also known as DexTer.",
    heroDescription:"Curious about technology, creativity, and everything in between.",
    explore:"Explore my world",getInTouch:"Get in touch",heroFootnote:"Learning. Creating. Exploring.",
    chipCurious:"CURIOUS BY DEFAULT",chipBuilding:"BUILDING MY OWN PATH",scroll:"SCROLL TO EXPLORE",
    aboutTitle:"A little about me.",aboutLead:"Still learning.<br><span>Always building.</span>",
    aboutText:"I'm Mohammad, also known as DexTer. I'm interested in technology, programming, creative media, and discovering new things. I enjoy experimenting with ideas and turning curiosity into real projects. This is my little corner of the internet.",
    aboutAside:"A personal space for the things I’m curious about, the things I make, and the things I’m still figuring out.",
    noteLabel:"NO FINISHED STORY. JUST THE JOURNEY.",interestsTitle:"Things I'm into.",
    interestsSubtitle:"A few topics that keep me curious.",programming:"Programming",
    programmingText:"Exploring web development and building useful digital products.",technology:"Technology",
    technologyText:"Following technology, software, and the digital world.",editing:"Video Editing",
    editingText:"Experimenting with visual storytelling and editing.",creativity:"Creativity",
    creativityText:"Learning, exploring ideas, and creating new things.",projectsTitle:"Things I'm building.",
    projectsSubtitle:"Small steps, real experiments, and ideas in progress.",personalProject:"PERSONAL PROJECT",
    nexusMediaText:"A personal media project exploring technology, internet access, and digital issues.",
    nexusToolboxText:"A collection of useful digital tools designed to make everyday tasks easier.",
    inProgress:"In progress",rightNow:"RIGHT NOW",nowTitle:"What I'm up to.",
    nowText:"Currently learning, experimenting, and working on new ideas. Always exploring something new.",
    learningPill:"Learning",experimentingPill:"Experimenting",buildingPill:"Building",sayHello:"SAY HELLO",
    contactTitle:"Let's connect.",contactText:"Find me around the internet. I'm always happy to connect and exchange ideas.",
    followOnX:"Find me on X",githubProfile:"GitHub profile",
    footer:"© 2026 Mohammad (DexTer). Made with curiosity."
  },
  fa: {
    navHome:"خانه",navAbout:"درباره من",navInterests:"علاقه‌مندی‌ها",navProjects:"پروژه‌ها",navContact:"ارتباط",
    eyebrow:"فضای شخصی / ۲۰۲۶",hello:"سلام، من",alias:"همون DexTer.",
    heroDescription:"کنجکاو درباره تکنولوژی، خلاقیت و هر چیزی که بین این دو قرار می‌گیره.",
    explore:"دنیای من رو ببین",getInTouch:"ارتباط با من",heroFootnote:"یاد می‌گیرم. می‌سازم. کشف می‌کنم.",
    chipCurious:"همیشه کنجکاو",chipBuilding:"در حال ساختن مسیر خودم",scroll:"برای کشف بیشتر اسکرول کن",
    aboutTitle:"کمی درباره من.",aboutLead:"هنوز در حال یادگیری‌ام.<br><span>همیشه در حال ساختن.</span>",
    aboutText:"من محمد هستم، با نام مستعار DexTer. به تکنولوژی، برنامه‌نویسی، رسانه‌های خلاقانه و کشف چیزهای جدید علاقه دارم. از تجربه کردن ایده‌ها و تبدیل کنجکاوی به پروژه‌های واقعی لذت می‌برم. اینجا گوشه کوچکی از اینترنت منه.",
    aboutAside:"فضای شخصی من برای چیزهایی که برام جذابن، چیزهایی که می‌سازم و چیزهایی که هنوز دارم کشفشون می‌کنم.",
    noteLabel:"هنوز داستان کاملی نیست؛ فقط مسیر ادامه داره.",interestsTitle:"چیزهایی که دوست دارم.",
    interestsSubtitle:"چند موضوع که همیشه کنجکاوم نگه می‌دارن.",programming:"برنامه‌نویسی",
    programmingText:"کشف دنیای توسعه وب و ساخت محصولات دیجیتال کاربردی.",technology:"تکنولوژی",
    technologyText:"دنبال کردن فناوری، نرم‌افزار و دنیای دیجیتال.",editing:"تدوین ویدئو",
    editingText:"تجربه کردن روایت تصویری و تدوین ویدئو.",creativity:"خلاقیت",
    creativityText:"یادگیری، کشف ایده‌ها و خلق چیزهای تازه.",projectsTitle:"چیزهایی که می‌سازم.",
    projectsSubtitle:"قدم‌های کوچک، تجربه‌های واقعی و ایده‌هایی که هنوز در حال شکل گرفتنن.",personalProject:"پروژه شخصی",
    nexusMediaText:"یک پروژه رسانه‌ای شخصی درباره تکنولوژی، دسترسی به اینترنت و مسائل دنیای دیجیتال.",
    nexusToolboxText:"مجموعه‌ای از ابزارهای دیجیتال کاربردی برای ساده‌تر کردن کارهای روزمره.",
    inProgress:"در حال توسعه",rightNow:"این روزها",nowTitle:"این روزها مشغول چی‌ام؟",
    nowText:"در حال یادگیری، تجربه کردن و کار روی ایده‌های جدیدم. همیشه چیزی برای کشف کردن وجود داره.",
    learningPill:"یادگیری",experimentingPill:"تجربه کردن",buildingPill:"ساختن",sayHello:"سلامی بکن",
    contactTitle:"در ارتباط باشیم.",contactText:"می‌تونی من رو در شبکه‌های اجتماعی پیدا کنی. همیشه از آشنایی و تبادل ایده استقبال می‌کنم.",
    followOnX:"پیدا کردن من در X",githubProfile:"پروفایل گیت‌هاب",
    footer:"© ۲۰۲۶ محمد (DexTer). ساخته‌شده با کنجکاوی."
  }
};

let currentLanguage = "en";
const languageToggle = document.getElementById("languageToggle");

function setLanguage(language) {
  currentLanguage = language;
  const isPersian = language === "fa";
  document.documentElement.lang = language;
  document.documentElement.dir = isPersian ? "rtl" : "ltr";
  document.body.dir = isPersian ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key] !== undefined) {
      element.innerHTML = translations[language][key];
    }
  });
  languageToggle.textContent = isPersian ? "EN" : "FA";
  languageToggle.setAttribute("aria-label", isPersian ? "Switch to English" : "تغییر زبان به فارسی");
  try { localStorage.setItem("dexter-language", language); } catch (_) {}
}

languageToggle.addEventListener("click", () => {
  setLanguage(currentLanguage === "en" ? "fa" : "en");
});

const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
menuToggle.addEventListener("click", () => {
  const open = mobileNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

function configureOptionalLink(id, url) {
  const link = document.getElementById(id);
  if (url && /^https:\/\/[^\s]+$/i.test(url)) {
    link.href = url;
    link.hidden = false;
  } else {
    link.hidden = true;
  }
}
configureOptionalLink("xLink", SITE_CONFIG.xUrl);
configureOptionalLink("githubLink", SITE_CONFIG.githubUrl);

// Reveal sections gently as they enter the viewport.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// Restore the visitor's last language preference.
let savedLanguage = "en";
try {
  const stored = localStorage.getItem("dexter-language");
  if (stored === "fa" || stored === "en") savedLanguage = stored;
} catch (_) {}
setLanguage(savedLanguage);
