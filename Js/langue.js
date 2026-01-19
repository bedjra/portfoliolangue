// Hamburger menu management
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

document.addEventListener("click", (e) => {
  if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  }
});

// Language selector management
const languageSelector = document.getElementById("languageSelector");
const languageButton = document.getElementById("languageButton");
const currentFlag = document.getElementById("currentFlag");
const currentLang = document.getElementById("currentLang");
const languageOptions = document.querySelectorAll(".language-option");

languageButton.addEventListener("click", (e) => {
  e.stopPropagation();
  languageSelector.classList.toggle("active");
});

document.addEventListener("click", (e) => {
  if (!languageSelector.contains(e.target)) {
    languageSelector.classList.remove("active");
  }
});

// Translations
const translations = {
  fr: {
    // Navigation
    home: "Accueil",
    services: "Services",
    about: "À propos",
    contact: "Contact",
    
    // Hero Section
    heroTitle: `Du code,<br>Des solutions.<br><span style="color:#234A90;">Qui fonctionnent</span>`,
    heroDescription: "Développeur web passionné, je crée des applications fiables, scalables et pensées pour la performance.",
    ctaButton: "Télécharger CV",
    ctaButton2: "Contactez-moi",

    // About Section
    aboutName: "Armel BEDJRA",
    aboutRole: "Développeur Web Backend",
    aboutIntro: `Salut, je suis <strong>Armel BEDJRA</strong>, passionné par le <span class="highlight">développement backend</span>. Je crée des applications performantes et sécurisées.`,
    aboutPara1: "J'aime optimiser l'architecture logicielle pour construire des solutions scalables et maintenables.",
    aboutPara2: "Résolution de problèmes complexes et apprentissage continu sont mes moteurs.",
    experienceTitle: "Expérience",
    jobDate: "02/2025 — 02/2026",
    jobTitle: "Développeur Backend Spring Boot",
    jobCompany: "WIICODE (Togo) — Lomé",
    jobTask1: "Développement et amélioration des solutions internes",
    jobTask2: "Mise en place d'APIs sécurisées",
    jobTask3: "Optimisation des performances & bases de données",
    jobTask4: "Développement de nouvelles fonctionnalités",
    jobTask5: "Documentation et accompagnement des équipes",

    // Services Section
    servicesTitle: "MES SERVICES",
    servicesIntro: "Solutions web modernes, performantes et évolutives",
    service1Title: "Backend Spring Boot",
    service1Desc: "Conception et développement d'API REST sécurisées, performantes et scalables avec Spring Boot, JPA/Hibernate, MySQL/PostgreSQL et JWT.",
    service1More: "Me contacter",
    service2Title: "Backend Flask",
    service2Desc: "Développement d'API légères et rapides avec Flask, intégration de bases de données, authentification JWT et communication avec des frontends modernes.",
    service2More: "Me contacter",
    service3Title: "Angular & React",
    service3Desc: "Création d'interfaces modernes, rapides et responsives avec Angular et React : dashboards, formulaires, consommation d'API REST et UX professionnelle.",
    service3More: "Me contacter",

    // Contact Section
    contactTitle: "CONTACTEZ-NOUS",
    contactSubtitle: "Envoyez-nous un message",
    contactButton: "Envoyer le message",
    addressText: "Lomé - Togo",
    emailText: "Email : armelbedjra@wiicode.com",
    phoneText: "(+228) 97 94 38 44",
    contactNamePlaceholder: "Entrez votre nom...",
    contactPhonePlaceholder: "Entrez votre numéro...",
    contactMessagePlaceholder: "Entrez votre message...",

    // Footer
    footerText: "Armel BEDJRA — Des solutions backend robustes, des APIs performantes et des applications fiables, pensées pour vos projets web.",
    copyright: "Copyright 2025. Tous droits réservés"
  },
  
  en: {
    // Navigation
    home: "Home",
    services: "Services",
    about: "About",
    contact: "Contact",
    
    // Hero Section
    heroTitle: `Code,<br>Solutions.<br><span style="color:#234A90;">That work</span>`,
    heroDescription: "Passionate web developer, I build reliable, scalable applications designed for performance.",
    ctaButton: "Download CV",
    ctaButton2: "Contact Me",

    // About Section
    aboutName: "Armel BEDJRA",
    aboutRole: "Backend Web Developer",
    aboutIntro: `Hi, I'm <strong>Armel BEDJRA</strong>, passionate about <span class="highlight">backend development</span>. I create high-performance and secure applications.`,
    aboutPara1: "I love optimizing software architecture to build scalable and maintainable solutions.",
    aboutPara2: "Solving complex problems and continuous learning are my driving forces.",
    experienceTitle: "Experience",
    jobDate: "02/2025 — 02/2026",
    jobTitle: "Spring Boot Backend Developer",
    jobCompany: "WIICODE (Togo) — Lomé",
    jobTask1: "Development and improvement of internal solutions",
    jobTask2: "Implementation of secure APIs",
    jobTask3: "Performance optimization & database management",
    jobTask4: "Development of new features",
    jobTask5: "Documentation and team support",

    // Services Section
    servicesTitle: "MY SERVICES",
    servicesIntro: "Modern, high-performance and scalable web solutions",
    service1Title: "Spring Boot Backend",
    service1Desc: "Design and development of secure, high-performance and scalable REST APIs with Spring Boot, JPA/Hibernate, MySQL/PostgreSQL and JWT.",
    service1More: "Contact me",
    service2Title: "Flask Backend",
    service2Desc: "Development of lightweight and fast APIs with Flask, database integration, JWT authentication and communication with modern frontends.",
    service2More: "Contact me",
    service3Title: "Angular & React",
    service3Desc: "Creation of modern, fast and responsive interfaces with Angular and React: dashboards, forms, REST API consumption and professional UX.",
    service3More: "Contact me",

    // Contact Section
    contactTitle: "CONTACT US",
    contactSubtitle: "Send us a message",
    contactButton: "Send Message",
    addressText: "Lomé - Togo",
    emailText: "Email: armelbedjra@wiicode.com",
    phoneText: "(+228) 97 94 38 44",
    contactNamePlaceholder: "Enter your name...",
    contactPhonePlaceholder: "Enter your phone number...",
    contactMessagePlaceholder: "Enter your message...",

    // Footer
    footerText: "Armel BEDJRA — Robust backend solutions, high-performance APIs and reliable applications designed for your web projects.",
    copyright: "Copyright 2025. All rights reserved"
  }
};

// Apply translations on language option click
languageOptions.forEach((option) => {
  option.addEventListener("click", () => {
    const selectedLang = option.dataset.lang;

    // Update active state
    languageOptions.forEach((opt) => opt.classList.remove("active"));
    option.classList.add("active");

    // Update flag and language text
    currentFlag.className = selectedLang === "fr" ? "flag-icon flag-fr" : "flag-icon flag-en";
    currentLang.textContent = selectedLang === "fr" ? "Français" : "English";

    // Update page content
    updatePageContent(selectedLang);
    
    // Close dropdown
    languageSelector.classList.remove("active");
  });
});

// Dynamic content update function
function updatePageContent(lang) {
  const t = translations[lang];

  // Update Navigation
  const navLinks = document.querySelectorAll(".nav-link");
  if (navLinks[0]) navLinks[0].textContent = t.home;
  if (navLinks[1]) navLinks[1].textContent = t.about;
  if (navLinks[2]) navLinks[2].textContent = t.services;
  if (navLinks[3]) navLinks[3].textContent = t.contact;

  // Update Hero Section
  const heroTitle = document.querySelector(".hero-title");
  const heroDesc = document.querySelector(".hero-description");
  const btnCv = document.getElementById("btnCv");
  const btnContact = document.getElementById("btnContact");
  
  if (heroTitle) heroTitle.innerHTML = t.heroTitle;
  if (heroDesc) heroDesc.textContent = t.heroDescription;
  if (btnCv) btnCv.textContent = t.ctaButton;
  if (btnContact) btnContact.textContent = t.ctaButton2;

  // Update About Section
  const aboutName = document.querySelector(".name");
  const aboutRole = document.querySelector(".role");
  const descriptionParagraphs = document.querySelectorAll(".description p");
  const sectionTitle = document.querySelector(".section-title");
  const jobDate = document.querySelector(".job-date");
  const jobTitle = document.querySelector(".job-title");
  const jobCompany = document.querySelector(".job-company");
  const jobTasks = document.querySelectorAll(".job-tasks li");

  if (aboutName) aboutName.textContent = t.aboutName;
  if (aboutRole) aboutRole.textContent = t.aboutRole;
  if (descriptionParagraphs[0]) descriptionParagraphs[0].innerHTML = t.aboutIntro;
  if (descriptionParagraphs[1]) descriptionParagraphs[1].textContent = t.aboutPara1;
  if (descriptionParagraphs[2]) descriptionParagraphs[2].textContent = t.aboutPara2;
  if (sectionTitle) sectionTitle.textContent = `      ${t.experienceTitle}`;
  if (jobDate) jobDate.textContent = t.jobDate;
  if (jobTitle) jobTitle.textContent = t.jobTitle;
  if (jobCompany) jobCompany.textContent = t.jobCompany;
  if (jobTasks[0]) jobTasks[0].textContent = t.jobTask1;
  if (jobTasks[1]) jobTasks[1].textContent = t.jobTask2;
  if (jobTasks[2]) jobTasks[2].textContent = t.jobTask3;
  if (jobTasks[3]) jobTasks[3].textContent = t.jobTask4;
  if (jobTasks[4]) jobTasks[4].textContent = t.jobTask5;

  // Update Services Section
  const servicesTitle = document.getElementById("servicesTitle");
  const servicesIntro = document.getElementById("servicesIntro");
  
  if (servicesTitle) servicesTitle.textContent = t.servicesTitle;
  if (servicesIntro) servicesIntro.textContent = t.servicesIntro;
  
  // Service 1
  const service1Title = document.getElementById("service1Title");
  const service1Desc = document.getElementById("service1Desc");
  const service1More = document.getElementById("service1More");
  
  if (service1Title) service1Title.textContent = t.service1Title;
  if (service1Desc) service1Desc.textContent = t.service1Desc;
  if (service1More) service1More.innerHTML = `${t.service1More} <span>↗</span>`;
  
  // Service 2
  const service2Title = document.getElementById("service2Title");
  const service2Desc = document.getElementById("service2Desc");
  const service2More = document.getElementById("service2More");
  
  if (service2Title) service2Title.textContent = t.service2Title;
  if (service2Desc) service2Desc.textContent = t.service2Desc;
  if (service2More) service2More.innerHTML = `${t.service2More} <span>↗</span>`;
  
  // Service 3
  const service3Title = document.getElementById("service3Title");
  const service3Desc = document.getElementById("service3Desc");
  const service3More = document.getElementById("service3More");
  
  if (service3Title) service3Title.textContent = t.service3Title;
  if (service3Desc) service3Desc.textContent = t.service3Desc;
  if (service3More) service3More.innerHTML = `${t.service3More} <span>↗</span>`;

  // Update Contact Section
  const contactTitle = document.getElementById("contactTitle");
  const contactSubtitle = document.getElementById("contactSubtitle");
  const contactButton = document.getElementById("contactButton");
  const addressText = document.getElementById("addressText");
  const emailText = document.getElementById("emailText");
  const phoneText = document.getElementById("phoneText");
  
  if (contactTitle) contactTitle.textContent = t.contactTitle;
  if (contactSubtitle) contactSubtitle.textContent = t.contactSubtitle;
  if (contactButton) contactButton.textContent = t.contactButton;
  if (addressText) addressText.textContent = t.addressText;
  if (emailText) emailText.textContent = t.emailText;
  if (phoneText) phoneText.textContent = t.phoneText;

  // Update Contact Form Placeholders
  const contactName = document.getElementById("contactName");
  const contactPhone = document.getElementById("contactPhone");
  const contactMessage = document.getElementById("contactMessage");
  
  if (contactName) contactName.placeholder = t.contactNamePlaceholder;
  if (contactPhone) contactPhone.placeholder = t.contactPhonePlaceholder;
  if (contactMessage) contactMessage.placeholder = t.contactMessagePlaceholder;

  // Update Footer
  const footerText = document.getElementById("footerText");
  const copyright = docFument.getElementById("copyright");
  
  if (footerText) footerText.textContent = t.footerText;
  if (copyright) copyright.textContent = t.copyright;

  // Update HTML lang attribute
  document.documentElement.lang = lang;
}

// Initialize with default language (French)
document.addEventListener("DOMContentLoaded", () => {
  updatePageContent("fr");
});