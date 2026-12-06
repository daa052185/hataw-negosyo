
"use strict";

/* ========================================
   HATAW NEGOSYO
   APPLICATION DIRECTORY
   ======================================== */

const tools = [

  {
    id: "monthend",
    name: "Hataw Negosyo Month End Accounting Hustle",
    category: "finance",
    url: "https://daa052185.github.io/hataw-negosyo-monthendaccounting/",
    icon: "operations",

    en: {
      description: "Simplify month-end accounting preparation with free, easy-to-use report templates designed for busy small business owners without accounting experience.",

      features: [
        "13 essential accounting report templates",
        "Automatic calculations and report generation",
        "Nevada-specific accounting preparation",
        "Printable PDF and CSV reports",
        "Monthly CPA report packages"
      ]
    },

    fil: {
      description: "Padaliin ang paghahanda ng buwanang accounting reports gamit ang mga libreng template para sa mga abalang may-ari ng maliliit na negosyo.",

      features: [
        "13 mahahalagang accounting report templates",
        "Awtomatikong pagkalkula at paggawa ng ulat",
        "Gabay sa paghahanda ng accounting sa Nevada",
        "Mga ulat na PDF at CSV",
        "Buwanang report package para sa CPA"
      ]
    }
  },

  {
    id: "payroll",
    name: "Hataw Payroll Solutions",
    category: "finance",
    url: "https://daa052185.github.io/hatawpayroll/",
    icon: "wallet",

    en: {
      description: "Simplify payroll planning and wage calculations for small businesses operating in Nevada.",
      features: [
        "Payroll and wage calculations",
        "Nevada tax planning assistance",
        "Employee payroll organization",
        "Payroll calculation assistance"
      ]
    },

    fil: {
      description: "Padaliin ang pagpaplano ng payroll at pagkalkula ng sahod para sa maliliit na negosyo sa Nevada.",
      features: [
        "Pagkalkula ng payroll at sahod",
        "Gabay sa buwis sa Nevada",
        "Pag-aayos ng payroll",
        "Tulong sa pagkalkula ng sahod"
      ]
    }
  },

  {
    id: "time",
    name: "Hataw Negosyo Free Time Tracking Tool",
    category: "workforce",
    url: "https://daa052185.github.io/hataw-negosyo-timetracking/#dashboard",
    icon: "clock",

    en: {
      description: "Manage employee attendance, working hours, overtime estimates and labor costs in one convenient workspace.",
      features: [
        "Employee clock-in and clock-out",
        "Overtime and wage estimates",
        "Timesheets and labor reports",
        "Currency and language settings"
      ]
    },

    fil: {
      description: "Pamahalaan ang attendance, oras ng trabaho, overtime at gastos sa pasahod.",
      features: [
        "Clock-in at clock-out",
        "Tantiya ng overtime at sahod",
        "Timesheets at mga ulat",
        "Pagpili ng pera at wika"
      ]
    }
  },

  {
    id: "tips",
    name: "TipShare",
    category: "workforce",
    url: "https://daa052185.github.io/DaniloTipDistribution/",
    icon: "tips",

    en: {
      description: "Make credit card tip distribution easier for restaurants, cafes and hospitality businesses.",
      features: [
        "Hours-based tip distribution",
        "Individual employee calculations",
        "Shared tip pool assistance",
        "Simple calculation workflow"
      ]
    },

    fil: {
      description: "Padaliin ang paghahati ng credit card tips para sa mga restaurant, cafe at iba pang negosyo.",
      features: [
        "Paghahati batay sa oras ng trabaho",
        "Pagkalkula para sa bawat empleyado",
        "Gabay sa tip pooling",
        "Madaling proseso ng pagkalkula"
      ]
    }
  },

  {
    id: "blindspot",
    name: "Business Blindspot",
    category: "operations",
    url: "https://daa052185.github.io/aquinobusiness-blindspot/",
    icon: "operations",

    en: {
      description: "Stay organized and keep important business obligations from slipping through the cracks.",
      features: [
        "Invoice and obligation tracking",
        "Business task organization",
        "Operational visibility",
        "Business management assistance"
      ]
    },

    fil: {
      description: "Panatilihing organisado ang mahahalagang tungkulin at obligasyon ng iyong negosyo.",
      features: [
        "Pagsubaybay sa mga invoice",
        "Pag-aayos ng mga gawain",
        "Pagsubaybay sa operasyon",
        "Gabay sa pamamahala ng negosyo"
      ]
    }
  }

];

/* ========================================
   APPLICATION ICONS
   ======================================== */

const icons = {

  wallet: `
    <svg viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         stroke-width="1.6"
         stroke-linecap="round"
         stroke-linejoin="round"
         aria-hidden="true">

      <rect x="3" y="5" width="18" height="15" rx="3"/>
      <path d="M3 8V5l14-3v3"/>
      <path d="M21 11h-5a2 2 0 0 0 0 4h5"/>
      <path d="M16 13h.01"/>

    </svg>
  `,

  clock: `
    <svg viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         stroke-width="1.6"
         stroke-linecap="round"
         stroke-linejoin="round"
         aria-hidden="true">

      <circle cx="12" cy="12" r="9"/>
      <path d="M12 6v6l4 2"/>

    </svg>
  `,

  tips: `
    <svg viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         stroke-width="1.6"
         stroke-linecap="round"
         stroke-linejoin="round"
         aria-hidden="true">

      <circle cx="15" cy="6" r="4"/>
      <path d="M15 4v4M13.5 6h3"/>
      <path d="M2 14h4l4-3h4a2 2 0 0 1 0 4h-3"/>
      <path d="M2 14v6h5l5 2 9-6a2 2 0 0 0-2-3l-5 3"/>

    </svg>
  `,

  operations: `
    <svg viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         stroke-width="1.6"
         stroke-linecap="round"
         stroke-linejoin="round"
         aria-hidden="true">

      <rect x="4" y="3" width="16" height="18" rx="2"/>
      <path d="m7 8 1 1 2-2M13 8h4"/>
      <path d="m7 13 1 1 2-2M13 13h4"/>
      <path d="M7 18h10"/>

    </svg>
  `

};

/* ========================================
   LANGUAGE TRANSLATIONS
   ======================================== */

const translations = {

  en: {

    navTools: "Business Tools",

    navMission: "Our Mission",

    eyebrow: "BUILT FOR SMALL BUSINESS",

    headline: "Free Business Tools. Real Business Impact.",

    heroDescription: "A growing ecosystem of free digital business solutions designed to simplify operations, empower entrepreneurs and help small businesses thrive without expensive software subscriptions.",

    explore: "Explore Free Tools →",

    free: "✓ Free to use",

    subscription: "✓ No subscriptions",

    accessible: "✓ Easy to access",

    monthlyCost: "Monthly Hub Cost",

    onlineAccess: "Online Access",

    possibilities: "Endless Possibilities",

    commitment: "Small Business Focused",

    toolLabel: "THE HATAW TOOLKIT",

    toolHeading: "Your business. Your toolkit.",

    toolDescription: "Discover our growing collection of free digital tools designed to make everyday business operations simpler, smarter and more efficient.",

    growthHeading: "One Platform. Endless Possibilities.",

    growthText: "Our ecosystem continues to grow as we develop new solutions for the evolving needs of small businesses.",

    missionLabel: "TECHNOLOGY WITH PURPOSE",

    missionHeading: "Small businesses deserve great technology.",

    missionText: "Hataw Negosyo is an initiative by Aquino Business Solutions dedicated to making practical business technology accessible to entrepreneurs, startups, family-owned businesses and independent operators.",

    missionText2: "We believe limited financial resources should never stand in the way of entrepreneurial ambition. Our goal is to help business owners spend less time managing paperwork and more time building their dreams.",

    privacyHeading: "Your business data",

    privacyText: "The hub does not collect employee or financial records. Individual applications may store information in your browser. Review each application's storage settings and back up your records regularly.",

    responsibleHeading: "Use responsibly",

    responsibleText: "Our tools provide operational and calculation assistance. Verify payroll, tax, overtime and tip calculations against applicable laws before relying on them for official records.",

    growingHeading: "Built to grow",

    growingText: "Hataw Negosyo is a continuously evolving ecosystem of business solutions, committed to addressing the everyday challenges faced by small business owners.",

    footerMission: "Empowering small businesses through accessible technology.",

    search: "Search business tools...",

    all: "All categories",

    finance: "Finance & Payroll",

    workforce: "Workforce Management",

    operations: "Business Operations",

    launch: "Launch Tool",

    freeLabel: "FREE TOOL",

    noResults: "No tools match your search. Try another keyword.",

    resultText: "matching tools",

    newTab: "opens in a new tab"

  },

  fil: {

    navTools: "Mga Kasangkapan",

    navMission: "Aming Layunin",

    eyebrow: "PARA SA MALILIIT NA NEGOSYO",

    headline: "Libreng Kasangkapan. Tunay na Asenso.",

    heroDescription: "Isang lumalagong koleksyon ng mga libreng digital na solusyon upang mapadali ang operasyon at mapaunlad ang maliliit na negosyo nang walang mamahaling subscription.",

    explore: "Tingnan ang Libreng Tools →",

    free: "✓ Libreng gamitin",

    subscription: "✓ Walang subscription",

    accessible: "✓ Madaling gamitin",

    monthlyCost: "Buwanang Bayad sa Hub",

    onlineAccess: "Online Access",

    possibilities: "Walang Hanggang Posibilidad",

    commitment: "Para sa Maliliit na Negosyo",

    toolLabel: "MGA KASANGKAPAN NG HATAW",

    toolHeading: "Ang iyong negosyo. Ang iyong kasangkapan.",

    toolDescription: "Tuklasin ang aming lumalagong koleksyon ng mga libreng digital tool para sa mas madali at mahusay na operasyon ng negosyo.",

    growthHeading: "Isang Platform. Walang Hanggang Posibilidad.",

    growthText: "Patuloy kaming gumagawa ng mga bagong solusyon para sa nagbabagong pangangailangan ng maliliit na negosyo.",

    missionLabel: "TEKNOLOHIYANG MAY LAYUNIN",

    missionHeading: "Karapat-dapat ang maliliit na negosyo sa mahusay na teknolohiya.",

    missionText: "Ang Hataw Negosyo ay isang proyekto ng Aquino Business Solutions na naglalayong gawing abot-kamay ang praktikal na teknolohiya para sa mga negosyante at maliliit na negosyo.",

    missionText2: "Naniniwala kami na hindi dapat maging hadlang ang kakulangan sa puhunan sa pangarap ng bawat negosyante. Nais naming makatulong upang mas maraming oras ang mailaan sa pagpapalago ng negosyo.",

    privacyHeading: "Datos ng iyong negosyo",

    privacyText: "Hindi nangongolekta ang hub ng mga rekord ng empleyado o pananalapi. Maaaring mag-imbak ng datos sa browser ang bawat application. Regular na gumawa ng backup.",

    responsibleHeading: "Responsableng paggamit",

    responsibleText: "Ang mga tool ay nagbibigay ng tulong sa operasyon at pagkalkula. Suriin ang mga batas tungkol sa payroll, buwis, overtime at tips bago gamitin sa opisyal na rekord.",

    growingHeading: "Patuloy na lumalago",

    growingText: "Ang Hataw Negosyo ay isang patuloy na lumalagong koleksyon ng mga praktikal na solusyon para sa pang-araw-araw na hamon ng mga negosyante.",

    footerMission: "Pagsuporta sa maliliit na negosyo sa pamamagitan ng teknolohiya.",

    search: "Maghanap ng business tools...",

    all: "Lahat ng kategorya",

    finance: "Pananalapi at Payroll",

    workforce: "Pamamahala ng Empleyado",

    operations: "Operasyon ng Negosyo",

    launch: "Buksan ang Tool",

    freeLabel: "LIBRENG TOOL",

    noResults: "Walang nahanap na tool. Subukan ang ibang salita.",

    resultText: "na tool ang tumutugma",

    newTab: "magbubukas sa bagong tab"

  }

};
/* ADD MULTILINGUAL SUPPORT */

Object.assign(translations, extraTranslations);

Object.assign(translations.en, {
  motto: "GROW · THRIVE · PROSPER",
  skip: "Skip to business tools",
  filterLabel: "Filter by category",
  languageLabel: "Select language",
  navigationLabel: "Main navigation"
});

Object.assign(translations.fil, {
  motto: "UMUNLAD · UMASENSO · MAGTAGUMPAY",
  skip: "Pumunta sa mga kasangkapan",
  filterLabel: "Pumili ng kategorya",
  languageLabel: "Pumili ng wika",
  navigationLabel: "Pangunahing nabigasyon"
});

tools.forEach(tool => {
  const localized = extraToolTranslations[tool.id];

  if (!localized) return;

  Object.entries(localized).forEach(([lang, content]) => {
    tool[lang] = {
      description: content[0],
      features: content.slice(1)
    };
  });
});
/* ========================================
   INITIALIZE WEBSITE
   ======================================== */

const grid = document.getElementById("toolGrid");

const search = document.getElementById("search");

const category = document.getElementById("category");

const languageSelect = document.getElementById("language");

const results = document.getElementById("results");

let language = "en";

try {

  const savedLanguage = localStorage.getItem(
    "hataw-hub-language"
  );

  if (Object.hasOwn(translations, savedLanguage)) {
  language = savedLanguage;
}

} catch (error) {

  // Website remains usable without browser storage.

}

languageSelect.value = language;

/* ========================================
   CREATE APPLICATION CARDS
   ======================================== */

function createCard(tool) {

  const t = translations[language];

  const content = tool[language] || tool.en;

  const card = document.createElement("article");

  card.className = "tool-card";

  const top = document.createElement("div");

  top.className = "card-top";

  const icon = document.createElement("div");

  icon.className = "tool-icon";

  icon.innerHTML = icons[tool.icon] || icons.operations;

  const free = document.createElement("span");

  free.className = "free-label";

  free.textContent = t.freeLabel;

  top.append(icon, free);

  const categoryLabel = document.createElement("div");

  categoryLabel.className = "category-label";

  categoryLabel.textContent = t[tool.category];

  const title = document.createElement("h3");

  title.textContent = tool.name;

  const description = document.createElement("p");

  description.textContent = content.description;

  const features = document.createElement("ul");

  features.className = "feature-list";

  content.features.forEach(feature => {

    const item = document.createElement("li");

    item.textContent = feature;

    features.appendChild(item);

  });

  const footer = document.createElement("div");

  footer.className = "card-footer";

  const link = document.createElement("a");

  link.className = "launch-button";

  link.href = tool.url;

  link.target = "_blank";

  link.rel = "noopener noreferrer";

  link.setAttribute(
    "aria-label",
    `${t.launch}: ${tool.name} (${t.newTab})`
  );

  const label = document.createElement("span");

  label.textContent = t.launch;

  const arrow = document.createElement("span");

  arrow.textContent = "↗";

  arrow.setAttribute("aria-hidden", "true");

  link.append(label, arrow);

  footer.appendChild(link);

  card.append(
    top,
    categoryLabel,
    title,
    description,
    features,
    footer
  );

  return card;

}

/* ========================================
   SEARCH AND CATEGORY FILTERING
   ======================================== */

function renderTools() {

  const query = search.value.trim().toLowerCase();

  const selectedCategory = category.value;

  const t = translations[language];

  const filtered = tools.filter(tool => {

    const searchableText = [
  tool.name,
  t[tool.category],

  ...Object.keys(translations).flatMap(lang => {
    const content = tool[lang];

    return content
      ? [content.description, ...content.features]
      : [];
  })

].join(" ").toLowerCase();

    const matchesSearch = searchableText.includes(query);

    const matchesCategory =
      selectedCategory === "all" ||
      tool.category === selectedCategory;

    return matchesSearch && matchesCategory;

  });

  grid.replaceChildren();

  if (query || selectedCategory !== "all") {

    results.textContent =
      `${filtered.length} ${t.resultText}`;

  } else {

    results.textContent = "";

  }

  if (filtered.length === 0) {

    const empty = document.createElement("div");

    empty.className = "empty-state";

    empty.textContent = t.noResults;

    grid.appendChild(empty);

    return;

  }

  filtered.forEach(tool => {

    grid.appendChild(createCard(tool));

  });

}

/* ========================================
   LANGUAGE SETTINGS
   ======================================== */

function applyLanguage() {

  const t = translations[language];

  document.documentElement.lang = language;

  document.querySelectorAll("[data-i18n]").forEach(element => {

    const key = element.dataset.i18n;

    if (t[key]) {

      element.textContent = t[key];

    }

  });

  search.placeholder = t.search;

  search.setAttribute("aria-label", t.search);

  Array.from(category.options).forEach(option => {

    option.textContent = t[option.value];

  });

  category.setAttribute("aria-label", t.filterLabel);

languageSelect.setAttribute(
  "aria-label",
  t.languageLabel
);

document.querySelector("nav").setAttribute(
  "aria-label",
  t.navigationLabel
);

  renderTools();

}

/* ========================================
   EVENT LISTENERS
   ======================================== */

search.addEventListener("input", renderTools);

category.addEventListener("change", renderTools);

languageSelect.addEventListener("change", () => {

  language = Object.hasOwn(
  translations,
  languageSelect.value
) ? languageSelect.value : "en";

  try {

    localStorage.setItem(
      "hataw-hub-language",
      language
    );

  } catch (error) {

    // Language switching remains available.

  }

  applyLanguage();

});

/* ========================================
   START WEBSITE
   ======================================== */

document.getElementById("year").textContent =
  new Date().getFullYear();

applyLanguage();
