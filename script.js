/* DEXTER / NEXUS — progressive enhancement, no dependencies */
(() => {
  "use strict";

  const translations = {
    fa: {
      skip:"رفتن به محتوای اصلی",navHome:"خونه",navAbout:"درباره‌م",navInterests:"علاقه‌هام",navProjects:"پروژه‌هام",navJourney:"مسیر یادگیری",navContact:"ارتباط با من",
      eyebrow:"دارم یاد می‌گیرم، می‌سازم و تجربه می‌کنم",hello:"سلام، من محمدم",
      heroDescription:"به فناوری و برنامه‌نویسی علاقه دارم؛ دارم یاد می‌گیرم و ابزارها و تجربه‌های دیجیتال کاربردی می‌سازم.",
      viewProjects:"دیدن پروژه‌ها",viewGithub:"رفتن به GitHub",heroMeta:"یادگیری همیشگی · ایده‌های تازه · ساختن از روی کنجکاوی",scroll:"بیا بیشتر بگردیم",
      aboutTitle:"همه‌چی از <span class='gradient-text'>کنجکاوی شروع می‌شه.</span>",aboutSubtitle:"ایده‌های تازه رو پیدا می‌کنم و سعی می‌کنم به چیزهای واقعی و دیجیتال تبدیلشون کنم.",
      aboutCardOneTitle:"یاد گرفتن و ساختن",aboutCardOneText:"برنامه‌نویسی و ساخت نرم‌افزار رو دوست دارم؛ مخصوصاً وقتی چیز تازه‌ای یاد می‌گیرم و توی پروژه‌هام امتحانش می‌کنم.",
      aboutCardTwoTitle:"ابزارهای به‌دردبخور",aboutCardTwoText:"دوست دارم ابزارهایی بسازم که کار با فناوری رو راحت‌تر و دم‌دست‌تر کنن.",
      aboutCardThreeTitle:"قدم‌به‌قدم بهتر شدن",aboutCardThreeText:"هر پروژه یه فرصت تازه‌ست برای تمرین و بهتر شدن. قرار نیست یه‌شبه همه‌چی رو بلد باشم؛ قدم‌به‌قدم جلو می‌رم.",
      aboutQuote:"ایده‌ها با کنجکاوی شروع می‌شن و با تمرین جون می‌گیرن.",
      interestsTitle:"چیزهایی که <span class='gradient-text'>بهشون علاقه دارم</span>",interestsSubtitle:"چندتا از حوزه‌هایی که دارم بیشتر می‌شناسم و یاد می‌گیرم.",
      learningPractice:"یادگیری و تمرین",webInterfaces:"ساخت ظاهر سایت‌ها",webDev:"طراحی و توسعه وب",interestLearning:"علاقه و یادگیری",
      programming:"برنامه‌نویسی",logicConcepts:"فهم منطق و مفاهیم برنامه‌نویسی",technology:"دنیای فناوری",newIdeas:"دنبال کردن چیزهای تازه",
      videoEditing:"ادیت ویدئو",digitalCreativity:"ساختن چیزهای خلاقانه با ابزارهای دیجیتال",
      projectsTitle:"ایده‌هایی که <span class='gradient-text'>تبدیل به پروژه شدن</span>",projectsSubtitle:"چیزهایی که توی مسیر علاقه‌مندی‌هام ساختم یا دارم روشون کار می‌کنم.",
      nexusMediaText:"یه پروژه رسانه‌ای درباره فناوری، اینترنت و اتفاقات دنیای دیجیتال.",
      nexusToolboxText:"مجموعه‌ای از ابزارهای کاربردی که تا جای ممکن روی خود دستگاه اجرا می‌شن و حریم خصوصی رو جدی می‌گیرن.",
      viewProject:"دیدن پروژه",builtWithCuriosity:"با کنجکاوی و علاقه ساخته شده",moreOnGithub:"پروژه‌های بیشتر توی GitHub",
      journeyTitle:"هر قدم، <span class='gradient-text'>یه فرصت تازه‌ست</span>",journeySubtitle:"مهم اینه که کم‌کم جلو برم و هر روز یه چیز تازه یاد بگیرم.",
      journeyCardTitle:"دارم مسیر خودم رو می‌سازم",journeyCardText:"با تمرین برنامه‌نویسی، یاد گرفتن وب و ساخت پروژه‌های شخصی، دارم کم‌کم تجربه جمع می‌کنم.",
      nowLabel:"الان",ongoingLabel:"همیشه",nextLabel:"بعدی",
      roadmapOneTitle:"یاد گرفتن پایه‌ها",roadmapOneText:"تمرین مفاهیم برنامه‌نویسی، JavaScript و اینکه وب چطور کار می‌کنه.",
      roadmapTwoTitle:"ساخت پروژه‌های خودم",roadmapTwoText:"تبدیل ایده‌های کوچیک به ابزارها و پروژه‌هایی که واقعاً بشه ازشون استفاده کرد.",
      roadmapThreeTitle:"ادامه دادن و تجربه کردن",roadmapThreeText:"یاد گرفتن مهارت‌های تازه و بهتر کردن پروژه‌ها با تجربه‌ای که به دست میارم.",
      contactTitle:"راه‌های <span class='gradient-text'>ارتباط با من</span>",
      contactText:"از این راه‌ها می‌تونی پیدام کنی و باهام در ارتباط باشی.",codeProjects:"کدها و پروژه‌هام",mediaContact:"کانال و خبرها",
      footer:"با علاقه به فناوری و یادگیری ساخته شده.",websiteCode:"کد وب‌سایت",
      menuOpen:"باز کردن منو",menuClose:"بستن منو",switchToEnglish:"تغییر زبان به انگلیسی",switchToPersian:"تغییر زبان به فارسی"
    },
    en: {
      skip:"Skip to main content",navHome:"Home",navAbout:"About",navInterests:"Interests",navProjects:"Projects",navJourney:"Learning path",navContact:"Contact",
      eyebrow:"LEARNING, BUILDING & EXPLORING",hello:"Hey, I'm Mohammad",
      heroDescription:"Curious about technology and software development; learning by building useful tools and thoughtful digital experiences.",
      viewProjects:"Explore projects",viewGithub:"View GitHub",heroMeta:"Continuous learning · Fresh ideas · Building with curiosity",scroll:"SCROLL TO EXPLORE",
      aboutTitle:"Curiosity is where <span class='gradient-text'>everything begins.</span>",aboutSubtitle:"Discovering ideas and turning them into digital experiences.",
      aboutCardOneTitle:"Learning & building",aboutCardOneText:"I'm interested in programming and software development, and enjoy learning new concepts and applying them to personal projects.",
      aboutCardTwoTitle:"Useful tools",aboutCardTwoText:"I like building practical digital tools that make technology simpler and more accessible.",
      aboutCardThreeTitle:"Steady growth",aboutCardThreeText:"Every project is a chance to practice, experiment, and improve. I'm moving forward one step at a time.",
      aboutQuote:"Ideas begin with curiosity; practice gives them shape.",
      interestsTitle:"Things I'm <span class='gradient-text'>exploring.</span>",interestsSubtitle:"A few areas I'm learning about and exploring further.",
      learningPractice:"Learning & practice",webInterfaces:"Building web interfaces",webDev:"Web development",interestLearning:"Interest & learning",
      programming:"Programming",logicConcepts:"Exploring logic & concepts",technology:"Technology",newIdeas:"Following new ideas",
      videoEditing:"Video editing",digitalCreativity:"Creative digital work",
      projectsTitle:"Ideas brought <span class='gradient-text'>to life.</span>",projectsSubtitle:"Personal projects across digital media and technology.",
      nexusMediaText:"A media project exploring technology, internet access, and digital topics.",
      nexusToolboxText:"A collection of practical digital tools with a local-first approach and a focus on privacy.",
      viewProject:"View project",builtWithCuriosity:"Built with curiosity and care",moreOnGithub:"More projects on GitHub",
      journeyTitle:"Every step brings <span class='gradient-text'>a new possibility.</span>",journeySubtitle:"It's about continuous progress, not reaching a fixed destination.",
      journeyCardTitle:"Building my own path",journeyCardText:"By practicing programming, exploring the web, and building personal projects, I'm gaining experience one step at a time.",
      nowLabel:"NOW",ongoingLabel:"ONGOING",nextLabel:"NEXT",
      roadmapOneTitle:"Learning the fundamentals",roadmapOneText:"Practicing programming concepts, JavaScript, and how the web works.",
      roadmapTwoTitle:"Building personal projects",roadmapTwoText:"Turning small ideas into useful digital experiences.",
      roadmapThreeTitle:"Keep exploring",roadmapThreeText:"Learning new skills and improving projects through experience.",
      contactTitle:"Contact <span class='gradient-text'>&amp; Socials</span>",
      contactText:"Find my profiles and projects through the links below.",codeProjects:"Code & projects",mediaContact:"Media & updates",
      footer:"Made with curiosity about technology and learning.",websiteCode:"Website source",
      menuOpen:"Open menu",menuClose:"Close menu",switchToEnglish:"Switch language to English",switchToPersian:"Switch language to Persian"
    }
  };

  const root = document.documentElement;
  const body = document.body;
  const languageToggle = document.getElementById("languageToggle");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const header = document.getElementById("siteHeader");
  const progress = document.getElementById("scrollProgress");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let currentLanguage = "en";
  let scrollTicking = false;

  function setLanguage(language, persist = true) {
    if (!translations[language]) return;
    currentLanguage = language;
    const isPersian = language === "fa";
    root.lang = language;
    root.dir = isPersian ? "rtl" : "ltr";
    body.dir = root.dir;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const value = translations[language][element.dataset.i18n];
      if (typeof value === "string") element.innerHTML = value;
    });
    if (languageToggle) {
      languageToggle.textContent = isPersian ? "EN" : "FA";
      languageToggle.setAttribute("aria-label", translations[language][isPersian ? "switchToEnglish" : "switchToPersian"]);
    }
    if (menuToggle) {
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-label", translations[language][open ? "menuClose" : "menuOpen"]);
    }
    if (persist) {
      try { localStorage.setItem("dexter-language", language); } catch (_) {}
    }
  }

  try {
    const saved = localStorage.getItem("dexter-language");
    if (saved === "fa" || saved === "en") currentLanguage = saved;
  } catch (_) {}
  setLanguage(currentLanguage, false);

  if (languageToggle) {
    languageToggle.addEventListener("click", () => setLanguage(currentLanguage === "fa" ? "en" : "fa"));
  }

  if (menuToggle && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", translations[currentLanguage].menuOpen);
    };
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", translations[currentLanguage][open ? "menuClose" : "menuOpen"]);
    });
    navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
    document.addEventListener("click", event => {
      if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
    });
  }

  // Fail-open reveal: content is visible by default. Animation is opt-in only after
  // the observer is successfully created, with a timed fallback in case it fails.
  const revealItems = Array.from(document.querySelectorAll(".reveal"));
  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    revealItems.forEach(item => item.classList.add("visible"));
  } else {
    try {
      const observer = new IntersectionObserver((entries, instance) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            instance.unobserve(entry.target);
          }
        });
      }, { threshold: 0.01, rootMargin: "0px 0px -6% 0px" });
      root.classList.add("motion-enabled");
      revealItems.forEach(item => observer.observe(item));
      // Only reveal items as they enter the viewport; avoid a page-wide delayed animation.
    } catch (_) {
      revealItems.forEach(item => item.classList.add("visible"));
    }
  }

  const sections = Array.from(document.querySelectorAll("main section[id]"));
  function updateScrollState() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    if (progress) progress.style.transform = "scaleX(" + ratio + ")";
    if (header) header.classList.toggle("scrolled", window.scrollY > 24);
    let activeId = "home";
    const marker = window.scrollY + Math.min(window.innerHeight * 0.34, 260);
    sections.forEach(section => { if (section.offsetTop <= marker) activeId = section.id; });
    if (navLinks) navLinks.querySelectorAll(".nav-link").forEach(link => {
      const active = link.getAttribute("href") === "#" + activeId;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    scrollTicking = false;
  }
  window.addEventListener("scroll", () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(updateScrollState);
      scrollTicking = true;
    }
  }, { passive: true });
  window.addEventListener("resize", updateScrollState, { passive: true });
  updateScrollState();

  const typedRole = document.getElementById("typedRole");
  const roles = ["Aspiring Software Developer", "Web Development Learner", "Digital Creator"];
  if (typedRole && !reducedMotion.matches) {
    let roleIndex = 0, charIndex = roles[0].length, deleting = false, timerId = 0;
    const typeNext = () => {
      if (document.hidden) return;
      const phrase = roles[roleIndex];
      charIndex += deleting ? -1 : 1;
      typedRole.textContent = phrase.slice(0, charIndex);
      let delay = deleting ? 48 : 72;
      if (!deleting && charIndex >= phrase.length) { deleting = true; delay = 1400; }
      else if (deleting && charIndex <= 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 260; }
      timerId = window.setTimeout(typeNext, delay);
    };
    timerId = window.setTimeout(typeNext, 1600);
    document.addEventListener("visibilitychange", () => {
      window.clearTimeout(timerId);
      if (!document.hidden) timerId = window.setTimeout(typeNext, 500);
    });
  }
})();