/* DEXTER / NEXUS — progressive enhancement, no dependencies */
(() => {
  "use strict";

  const translations = {
    fa: {
      skip:"رفتن به محتوای اصلی",navHome:"خانه",navAbout:"درباره من",navInterests:"علاقه‌مندی‌ها",navProjects:"پروژه‌ها",navJourney:"مسیر یادگیری",navContact:"ارتباط",
      eyebrow:"در حال یادگیری، ساختن و تجربه‌کردن",hello:"سلام، من محمد هستم",
      heroDescription:"علاقه‌مند به فناوری و دنیای برنامه‌نویسی؛ در مسیر یادگیری و ساخت ابزارها و تجربه‌های دیجیتال کاربردی.",
      viewProjects:"دیدن پروژه‌ها",viewGithub:"مشاهده GitHub",heroMeta:"یادگیری مداوم · ایده‌های تازه · ساختن با کنجکاوی",scroll:"برای کاوش بیشتر اسکرول کن",
      aboutTitle:"کنجکاوی، نقطه‌ی شروع <span class='gradient-text'>هر چیزی است.</span>",aboutSubtitle:"در مسیر کشف ایده‌ها و تبدیل آن‌ها به تجربه‌های دیجیتال.",
      aboutCardOneTitle:"یادگیری و ساختن",aboutCardOneText:"به برنامه‌نویسی و توسعه نرم‌افزار علاقه دارم و از یادگیری مفاهیم تازه و به‌کارگیری آن‌ها در پروژه‌های شخصی لذت می‌برم.",
      aboutCardTwoTitle:"ابزارهای کاربردی",aboutCardTwoText:"دوست دارم ابزارهای دیجیتال مفید بسازم؛ چیزهایی که استفاده از فناوری را ساده‌تر و در دسترس‌تر کنند.",
      aboutCardThreeTitle:"رشد پیوسته",aboutCardThreeText:"هر پروژه فرصتی برای تمرین، تجربه و بهترشدن است؛ مسیر یادگیری را قدم‌به‌قدم ادامه می‌دهم.",
      aboutQuote:"ایده‌ها با کنجکاوی شروع می‌شوند؛ با تمرین شکل می‌گیرند.",
      interestsTitle:"چیزهایی که <span class='gradient-text'>دنبال می‌کنم</span>",interestsSubtitle:"حوزه‌هایی که در حال یادگیری و کشف بیشترشان هستم.",
      learningPractice:"یادگیری و تمرین",webInterfaces:"ساخت رابط‌های وب",webDev:"توسعه وب",interestLearning:"علاقه‌مندی و یادگیری",
      programming:"برنامه‌نویسی",logicConcepts:"کاوش مفاهیم و منطق",technology:"فناوری",newIdeas:"دنبال‌کردن ایده‌های تازه",
      videoEditing:"تدوین ویدئو",digitalCreativity:"علاقه به خلاقیت دیجیتال",
      projectsTitle:"ایده‌هایی که <span class='gradient-text'>جان گرفته‌اند</span>",projectsSubtitle:"پروژه‌های شخصی در فضای دیجیتال و فناوری.",
      nexusMediaText:"پروژه‌ای رسانه‌ای در حوزه فناوری، اینترنت و موضوعات دیجیتال.",
      nexusToolboxText:"مجموعه‌ای از ابزارهای دیجیتال کاربردی با رویکرد local-first و توجه به حریم خصوصی.",
      viewProject:"مشاهده پروژه",builtWithCuriosity:"ساخته‌شده با کنجکاوی و علاقه",moreOnGithub:"پروژه‌های بیشتر در GitHub",
      journeyTitle:"هر قدم، <span class='gradient-text'>یک امکان تازه</span>",journeySubtitle:"این مسیر درباره پیشرفت پیوسته است؛ نه رسیدن به یک نقطه ثابت.",
      journeyCardTitle:"در حال ساختن مسیر خودم",journeyCardText:"با تمرین برنامه‌نویسی، آشنایی بیشتر با وب و ساخت پروژه‌های شخصی، قدم‌به‌قدم تجربه‌های تازه به دست می‌آورم.",
      nowLabel:"اکنون",ongoingLabel:"مداوم",nextLabel:"بعدی",
      roadmapOneTitle:"یادگیری پایه‌ها",roadmapOneText:"تمرین مفاهیم برنامه‌نویسی، JavaScript و ساختار وب.",
      roadmapTwoTitle:"ساخت پروژه‌های شخصی",roadmapTwoText:"تبدیل ایده‌های کوچک به تجربه‌های دیجیتال قابل استفاده.",
      roadmapThreeTitle:"ادامه کاوش",roadmapThreeText:"یادگیری مهارت‌های تازه و بهترکردن پروژه‌ها با تجربه بیشتر.",
      contactTitle:"ایده‌ی بعدی را <span class='gradient-text'>از کجا شروع کنیم؟</span>",
      contactText:"برای دیدن کارها و پروژه‌ها، از راه‌های زیر سر بزنید.",codeProjects:"کدها و پروژه‌ها",mediaContact:"رسانه و ارتباط",
      footer:"ساخته‌شده با علاقه به فناوری و یادگیری.",websiteCode:"کد وب‌سایت",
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
      contactTitle:"Where should the <span class='gradient-text'>next idea begin?</span>",
      contactText:"Explore my work and projects through the links below.",codeProjects:"Code & projects",mediaContact:"Media & updates",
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
  let currentLanguage = "fa";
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
      }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
      root.classList.add("motion-enabled");
      revealItems.forEach(item => observer.observe(item));
      // Fail open if an observer callback is delayed or interrupted.
      window.setTimeout(() => revealItems.forEach(item => item.classList.add("visible")), 2200);
    } catch (_) {
      revealItems.forEach(item => item.classList.add("visible"));
    }
  }

  const sections = Array.from(document.querySelectorAll("main section[id]"));
  function updateScrollState() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    if (progress) progress.style.width = (ratio * 100) + "%";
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
      let delay = deleting ? 38 : 65;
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