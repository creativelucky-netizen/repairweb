/* ==========================================================
   BUSINESS CONFIGURATION — Edit only this block to customize
   your Shop Name, Phone, WhatsApp, Email, Address & Hours.
   ========================================================== */
const SITE_CONFIG = {
  brandName: "ApexTech",
  brandTagline: "IT & Digital Solutions",
  phoneRaw: "+919876543210",
  phoneDisplay: "+91 98765 43210",
  whatsappNumber: "919876543210", // Country code + number, no + or spaces
  whatsappDisplay: "+91 98765 43210",
  email: "hello@apextechsolutions.in",
  address: "Shop No. 12, Main Market Road, Your City",
  hours: "Mon – Sat: 9:30 AM – 8:00 PM",
  statDevices: "2,500+",
  statTurnaround: "Same-Day",
  statWebsites: "120+",
  statRating: "4.9 / 5"
};

/* ==========================================================
   Bilingual Dictionary (English & Hinglish)
   ========================================================== */
const TRANSLATIONS = {
  en: {
    navServices: "Services",
    navHardware: "Hardware Lab",
    navDigital: "Digital Studio",
    navPackages: "Packages",
    navFaq: "FAQ",
    navContact: "Contact",
    navBook: "Book Service",

    heroBadge: "Same-Day Repair & Business IT Support",
    heroTitle: 'Complete <span class="text-accent">IT Hardware</span> &amp; <span class="text-accent">Digital Services</span> Under One Roof',
    heroSubtitle: "From computer & laptop repair, new systems, printer service, toner refilling, and office networking — to custom website designing, brand logos, and professional business email setup.",
    heroPrimaryCta: "Book a Service",
    heroWhatsapp: "WhatsApp Now",
    trust1: "Fast Turnaround",
    trust2: "Genuine Parts & Ink",
    trust3: "Upfront Pricing",
    badgeTopTitle: "Service Warranty",
    badgeTopSub: "Genuine spares & tested",
    badgeBotTitle: "8 Core Services",
    badgeBotSub: "Home, office & online",

    servicesEyebrow: "Our Services",
    servicesTitle: "Everything Your Computer & Business Needs",
    servicesDesc: "Reliable hardware repair, sales, and maintenance paired with modern digital branding — managed by one trusted local team.",
    filterAll: "All Services (8)",
    filterHardware: "Hardware & Networking (5)",
    filterDigital: "Digital & Branding (3)",
    catHardware: "Hardware",
    catPrinting: "Printing",
    catNetwork: "Network",
    catDigital: "Digital",
    bookBtn: "Inquire",

    svc1Title: "Computer Repair & New PCs",
    svc1Desc: "Fast desktop troubleshooting, speed upgrades, virus cleanup, and custom-built or branded new computers for home and office use.",
    svc1B1: "OS installation, SSD & RAM upgrades",
    svc1B2: "SMPS, motherboard & display fixes",
    svc1B3: "New branded & custom-assembled PCs",
    svc1Price: "Starts at ₹299",

    svc2Title: "Laptop Repair & New Laptops",
    svc2Desc: "Precision chip-level laptop repair, original battery/screen replacements, and brand-new laptops tailored to your budget and work.",
    svc2B1: "Screen, keyboard, battery & hinge repair",
    svc2B2: "Motherboard, charging port & fan cleaning",
    svc2B3: "New & verified laptops (HP, Dell, Lenovo, Asus)",
    svc2Price: "Starts at ₹349",

    svc3Title: "Printer Service & Repair",
    svc3Desc: "Complete maintenance and repair for LaserJet, InkTank, and All-in-One printers for homes, schools, and busy offices.",
    svc3B1: "Paper jam, roller & fuser unit repair",
    svc3B2: "InkTank head cleaning & alignment",
    svc3B3: "Driver, USB & Wi-Fi printer installation",
    svc3Price: "Starts at ₹249",

    svc4Title: "Toner Refilling",
    svc4Desc: "Dark, smudge-free laser cartridge refilling using high-yield toner powder with thorough print quality testing on every refill.",
    svc4B1: "Black & color laser toner refilling",
    svc4B2: "OPC drum, wiper blade & chip replacement",
    svc4B3: "Bulk office cartridge pickup & delivery",
    svc4Price: "Starts at ₹199",

    svc5Title: "Networking Solutions",
    svc5Desc: "Stable, high-speed LAN & Wi-Fi networks designed for homes, shops, and multi-floor offices with clean structured cabling.",
    svc5B1: "Router, switch, repeater & mesh Wi-Fi setup",
    svc5B2: "CAT6 LAN cabling & network rack setup",
    svc5B3: "Shared printer, file server & security setup",
    svc5Price: "Starts at ₹499",

    svc6Title: "Website Designing",
    svc6Desc: "Modern, fast, mobile-friendly websites built to build trust and turn Google visitors into real phone calls and WhatsApp leads.",
    svc6B1: "Business websites, portfolios & landing pages",
    svc6B2: "E-commerce stores & product catalogs",
    svc6B3: "SEO-ready setup, SSL & WhatsApp integration",
    svc6Price: "Starts at ₹4,999",

    svc7Title: "Logo Designing",
    svc7Desc: "Original, memorable logos that look sharp on your website, Instagram profile, shop board, invoices, and visiting cards.",
    svc7B1: "Multiple custom concepts & revisions",
    svc7B2: "High-res PNG, PDF & vector source files",
    svc7B3: "Color palette & social media profile kit",
    svc7Price: "Starts at ₹999",

    svc8Title: "Professional Email Setup",
    svc8Desc: "Look credible in every client inbox with custom email like <strong>info@yourbusiness.com</strong> — secure, spam-free, and synced across devices.",
    svc8B1: "Google Workspace, Zoho & Microsoft 365",
    svc8B2: "Domain DNS, SPF, DKIM & DMARC security",
    svc8B3: "Mobile phone, Outlook & webmail sync",
    svc8Price: "Starts at ₹799",

    processEyebrow: "How It Works",
    processTitle: "Simple, Transparent 3-Step Service",
    step1Title: "Call, WhatsApp or Visit",
    step1Desc: "Share your device issue, toner model, or website/logo idea. Book a shop visit, office pickup, or quick online consultation.",
    step2Title: "Diagnosis & Clear Quote",
    step2Desc: "We inspect your system or understand your project requirements and share an honest, upfront price with zero hidden charges.",
    step3Title: "Fast Delivery & Support",
    step3Desc: "Quality-tested repairs, dark crisp toner refills, or launch-ready digital assets — backed by dependable after-service support.",

    hwEyebrow: "Hardware & Printing Lab",
    hwTitle: "Keep Your Office & Home Systems Running Without Downtime",
    hwDesc: "Whether it is a slow laptop, a dead desktop, a jammed office printer, an empty toner cartridge, or weak Wi-Fi in the back room — our technicians fix it cleanly and get you back to work fast.",
    hwF1: "Data-safe OS & SSD upgrades",
    hwF2: "Dark, streak-free toner refilling",
    hwF3: "Brand-new PCs & laptops with billing",
    hwF4: "Onsite office LAN & Wi-Fi setup",
    hwCta: "Schedule Repair / Pickup",
    askPriceBtn: "Ask Price on WhatsApp",

    digEyebrow: "Digital Branding Studio",
    digTitle: "Launch Your Business Online With a Look Customers Trust",
    digDesc: "Stop using personal Gmail IDs and outdated brochures. We design your business logo, build a fast mobile-friendly website, and set up your official company email — all synced together in one clean package.",
    digF1: "Mobile-first responsive websites",
    digF2: "Original logos with vector files",
    digF3: "Official @yourcompany.com email",
    digF4: "100% domain & account ownership",
    digCta: "Start Your Project",
    viewPackBtn: "View Starter Pack",

    stat1: "PCs, Laptops & Printers Serviced",
    stat2: "Standard Repair & Toner Turnaround",
    stat3: "Websites, Logos & Email Setups",
    stat4: "Customer Satisfaction Rating",

    packEyebrow: "Popular Plans",
    packTitle: "Simple Starting Packages",
    packDesc: "Transparent baseline options — final pricing is customized to your exact device model, office size, or website scope.",
    p1Tag: "Quick Fix",
    p1Title: "Walk-in Repair & Refill",
    p1F1: "Free basic device checkup on repair",
    p1F2: "Laser toner refilling with test print",
    p1F3: "OS installation, antivirus & tune-up",
    p1F4: "Printer paper-jam & driver setup",
    p1Btn: "Book Repair / Refill",
    popularBadge: "Most Popular",
    p2Tag: "Go Digital",
    p2Title: "Business Digital Starter",
    p2F1: "Modern responsive business website",
    p2F2: "Custom logo design + source files",
    p2F3: "Professional @yourcompany.com email",
    p2F4: "WhatsApp button, map & contact form",
    p2F5: "Basic SEO & mobile speed setup",
    p2Btn: "Get Digital Starter Pack",
    p3Tag: "For Offices",
    p3Title: "Office IT & AMC Support",
    p3F1: "Scheduled PC, laptop & printer checkups",
    p3F2: "Priority toner refilling & delivery",
    p3F3: "LAN, Wi-Fi & shared printer upkeep",
    p3F4: "Remote & onsite technician support",
    p3Btn: "Request Office Quote",

    faqEyebrow: "FAQ",
    faqTitle: "Common Questions",
    q1: "Do you provide warranty on computer & laptop repairs?",
    a1: "Yes. Every replaced component (like SSD, RAM, battery, keyboard, or screen) carries its manufacturer or service warranty, and our repair workmanship is backed by our post-service support guarantee.",
    q2: "Is toner refilling print quality as good as a new cartridge?",
    a2: "Yes. We use fine, high-yield toner powder matched to your specific printer model (HP, Canon, Brother, Epson, etc.), clean the cartridge internally, and inspect the drum and wiper blade before delivering a test-printed page.",
    q3: "Do you offer onsite visits for office networking and printers?",
    a3: "Absolutely. We provide onsite setup and troubleshooting for office LAN cabling, Wi-Fi routers, shared printers, bulk toner pickup/delivery, and desktop/laptop repairs across the local service area.",
    q4: "How long does it take to design a website and logo?",
    a4: "Logo design concepts are typically delivered in 2–3 working days. A standard responsive business website takes around 5–10 working days depending on the number of pages and content readiness.",
    q5: "Will I own my domain, website, logo, and professional email?",
    a5: "100% yes. Your domain name, source logo files, website code, and business email accounts (Google Workspace, Zoho Mail, or Microsoft 365) are registered under your name with full admin control handed over to you.",

    contactEyebrow: "Get In Touch",
    contactTitle: "Book a Repair, Refill or Digital Project Today",
    contactDesc: "Call us directly, chat on WhatsApp for quick pricing, or submit the form and our team will respond promptly.",
    lblCall: "Call Us",
    lblEmail: "Business Email",
    lblAddress: "Shop Address & Hours",
    formTitle: "Request a Free Quote",
    formSub: "Choose a service and tell us how we can help.",
    lblName: "Your Name *",
    lblPhone: "Phone / WhatsApp *",
    lblService: "Select Service *",
    lblMode: "Service Type",
    lblMessage: "Issue or Project Details",
    submitBtn: "Submit Inquiry",
    formNote: "Instant WhatsApp handoff available right after you submit.",
    successTitle: "Inquiry Ready!",
    successRefLabel: "Reference ID:",
    sendWaBtn: "Send on WhatsApp Now",
    newInquiryBtn: "Submit Another Inquiry",

    footerAbout: "Your one-stop partner for computer & laptop sales/repair, printer services, toner refilling, networking, websites, logos, and business email.",
    footerHardware: "Hardware Services",
    footerDigital: "Digital Services",
    footerContact: "Contact"
  },

  hi: {
    navServices: "Services",
    navHardware: "Repair Lab",
    navDigital: "Digital Studio",
    navPackages: "Plans",
    navFaq: "Sawaal",
    navContact: "Contact",
    navBook: "Book Karein",

    heroBadge: "Same-Day Repair & Business IT Support",
    heroTitle: 'Ek Hi Jagah <span class="text-accent">IT Hardware</span> Aur <span class="text-accent">Digital Services</span> Ka Poora Solution',
    heroSubtitle: "Computer & laptop repair ya naye systems, printer service, toner refilling, office networking — aur business ke liye website designing, logo designing aur professional email setup.",
    heroPrimaryCta: "Service Book Karein",
    heroWhatsapp: "WhatsApp Karein",
    trust1: "Tez Service",
    trust2: "Genuine Parts & Ink",
    trust3: "Seedha & Sahi Rate",
    badgeTopTitle: "Repair Warranty",
    badgeTopSub: "Original parts & tested",
    badgeBotTitle: "8 Core Services",
    badgeBotSub: "Home, office & online",

    servicesEyebrow: "Hamari Services",
    servicesTitle: "Aapke Computer Aur Business Ki Har Zaroorat",
    servicesDesc: "Bharosemand hardware repair, new systems aur digital branding — sab kuch ek hi local expert team ke paas.",
    filterAll: "Sabhi Services (8)",
    filterHardware: "Hardware & Network (5)",
    filterDigital: "Digital & Branding (3)",
    catHardware: "Hardware",
    catPrinting: "Printing",
    catNetwork: "Network",
    catDigital: "Digital",
    bookBtn: "Rate Poochein",

    svc1Title: "Computer Repair & New PC",
    svc1Desc: "Slow ya dead desktop ki fast repair, SSD/RAM upgrade, virus removal aur ghar ya office ke liye branded ya custom naya PC.",
    svc1B1: "Windows/OS install, SSD & RAM upgrade",
    svc1B2: "SMPS, motherboard aur display repair",
    svc1B3: "Naye branded & custom-assembled PCs",
    svc1Price: "₹299 se shuru",

    svc2Title: "Laptop Repair & New Laptop",
    svc2Desc: "Chip-level laptop repair, original battery/screen replacement aur aapke budget ke hisaab se bilkul naye laptops.",
    svc2B1: "Screen, keyboard, battery & hinge repair",
    svc2B2: "Motherboard, charging jack & cooling cleaning",
    svc2B3: "New laptops (HP, Dell, Lenovo, Asus)",
    svc2Price: "₹349 se shuru",

    svc3Title: "Printer Service & Repair",
    svc3Desc: "LaserJet, InkTank aur All-in-One printers ki complete servicing aur repair — home, school aur office dono ke liye.",
    svc3B1: "Paper jam, roller aur fuser repair",
    svc3B2: "InkTank print head cleaning & alignment",
    svc3B3: "Driver, USB aur Wi-Fi printer setup",
    svc3Price: "₹249 se shuru",

    svc4Title: "Toner Refilling",
    svc4Desc: "High-yield toner powder se dark aur saaf printing wali laser cartridge refilling — har refill par test print ke saath.",
    svc4B1: "Black & color laser toner refilling",
    svc4B2: "OPC drum, blade & chip replacement",
    svc4B3: "Office bulk pickup aur delivery",
    svc4Price: "₹199 se shuru",

    svc5Title: "Networking Solutions",
    svc5Desc: "Ghar, shop aur office ke liye strong LAN & Wi-Fi network setup — clean cabling aur high-speed connectivity ke saath.",
    svc5B1: "Router, switch, repeater & mesh Wi-Fi",
    svc5B2: "CAT6 LAN cabling & network rack",
    svc5B3: "Shared printer aur file sharing setup",
    svc5Price: "₹499 se shuru",

    svc6Title: "Website Designing",
    svc6Desc: "Modern, fast aur mobile-friendly business websites jo Google se aane wale visitors ko seedhe call aur WhatsApp leads mein badlein.",
    svc6B1: "Business website, portfolio & landing page",
    svc6B2: "E-commerce store & product catalog",
    svc6B3: "SEO-ready setup, SSL & WhatsApp button",
    svc6Price: "₹4,999 se shuru",

    svc7Title: "Logo Designing",
    svc7Desc: "Original aur yaadgar logos jo aapki website, Instagram, shop board, bill aur visiting card sab par sharp dikhein.",
    svc7B1: "Multiple custom concepts & revisions",
    svc7B2: "HD PNG, PDF & vector source files",
    svc7B3: "Brand colors & social profile kit",
    svc7Price: "₹999 se shuru",

    svc8Title: "Professional Email Setup",
    svc8Desc: "Ab normal Gmail nahi — clients ko mail bhejein <strong>info@yourbusiness.com</strong> se. Secure, spam-free aur sabhi devices par synced.",
    svc8B1: "Google Workspace, Zoho & Microsoft 365",
    svc8B2: "Domain DNS, SPF, DKIM & DMARC security",
    svc8B3: "Mobile phone, Outlook & webmail sync",
    svc8Price: "₹799 se shuru",

    processEyebrow: "Kaise Kaam Karta Hai",
    processTitle: "Aasaan 3-Step Service Process",
    step1Title: "Call, WhatsApp ya Visit",
    step1Desc: "Apna device problem, toner model ya website/logo ka idea batayein. Shop visit, pickup ya quick call book karein.",
    step2Title: "Checkup Aur Clear Rate",
    step2Desc: "Check karke hum aapko seedha aur imandaar rate batate hain — bina kisi hidden charge ke.",
    step3Title: "Fast Delivery & Support",
    step3Desc: "Tested repair, dark print toner refill ya ready website/logo — complete after-service support ke saath.",

    hwEyebrow: "Hardware & Printing Lab",
    hwTitle: "Ghar Aur Office Ka Kaam Kabhi Rukega Nahi",
    hwDesc: "Chahe slow laptop ho, dead desktop, paper-jam printer, khali toner cartridge ya weak Wi-Fi — hamari team fast aur saaf solution deti hai.",
    hwF1: "Data-safe OS aur SSD upgrades",
    hwF2: "Dark, bina dhabbe wali toner refilling",
    hwF3: "Bill & warranty ke saath naye PC/Laptop",
    hwF4: "Onsite office LAN & Wi-Fi setup",
    hwCta: "Repair / Pickup Book Karein",
    askPriceBtn: "WhatsApp par Rate Poochein",

    digEyebrow: "Digital Branding Studio",
    digTitle: "Apne Business Ko Online Professional Identity Dein",
    digDesc: "Personal Gmail aur purane design chhodiye. Hum aapka logo, mobile-friendly website aur official company email — sab kuch ek clean package mein ready karte hain.",
    digF1: "Mobile-friendly responsive website",
    digF2: "Original logo & vector source files",
    digF3: "Official @yourcompany.com email",
    digF4: "Domain aur account par 100% aapka control",
    digCta: "Project Shuru Karein",
    viewPackBtn: "Starter Pack Dekhein",

    stat1: "PC, Laptop & Printers Service Hue",
    stat2: "Standard Repair & Toner Time",
    stat3: "Website, Logo & Email Setups",
    stat4: "Customer Rating",

    packEyebrow: "Popular Plans",
    packTitle: "Shuruaati Service Packages",
    packDesc: "Yeh starting rates hain — final quote aapke exact model, office size ya website requirements ke hisaab se milta hai.",
    p1Tag: "Quick Fix",
    p1Title: "Walk-in Repair & Refill",
    p1F1: "Repair ke saath basic checkup free",
    p1F2: "Laser toner refill + test print",
    p1F3: "OS install, antivirus & speed tune-up",
    p1F4: "Printer paper-jam & driver setup",
    p1Btn: "Repair / Refill Book Karein",
    popularBadge: "Most Popular",
    p2Tag: "Go Digital",
    p2Title: "Business Digital Starter",
    p2F1: "Modern responsive business website",
    p2F2: "Custom logo design + source files",
    p2F3: "Professional @yourcompany.com email",
    p2F4: "WhatsApp button, map & inquiry form",
    p2F5: "Basic SEO & mobile speed setup",
    p2Btn: "Digital Starter Pack Lein",
    p3Tag: "For Offices",
    p3Title: "Office IT & AMC Support",
    p3F1: "Regular PC, laptop & printer checkup",
    p3F2: "Priority toner refill & delivery",
    p3F3: "LAN, Wi-Fi & shared printer care",
    p3F4: "Remote & onsite technician support",
    p3Btn: "Office Quote Maangein",

    faqEyebrow: "Aam Sawaal",
    faqTitle: "Frequently Asked Questions",
    q1: "Kya computer & laptop repair par warranty milti hai?",
    a1: "Ji haan. Har badle gaye part (SSD, RAM, battery, keyboard, screen) par company ya service warranty milti hai, aur hamare kaam par post-service support guarantee hoti hai.",
    q2: "Kya refilled toner ki print quality naye jaisi hoti hai?",
    a2: "Bilkul. Hum aapke printer model (HP, Canon, Brother, Epson) ke hisaab se high-yield toner powder dalte hain, cartridge saaf karte hain aur drum check karke test print dikhate hain.",
    q3: "Kya office networking aur printer ke liye onsite visit milta hai?",
    a3: "Haan ji. Office LAN cabling, Wi-Fi router, shared printer, bulk toner pickup/delivery aur desktop/laptop service ke liye hamari team onsite visit karti hai.",
    q4: "Website aur logo banne mein kitna time lagta hai?",
    a4: "Logo concepts usually 2–3 working days mein mil jaate hain. Ek standard responsive business website lagbhag 5–10 working days mein ready ho jaati hai.",
    q5: "Kya domain, website, logo aur email mere naam par hoga?",
    a5: "100% haan. Aapka domain, logo source files, website aur professional email (Google Workspace, Zoho ya Microsoft 365) aapke naam par register hota hai aur poora admin control aapko diya jaata hai.",

    contactEyebrow: "Sampark Karein",
    contactTitle: "Aaj Hi Repair, Refill Ya Digital Project Book Karein",
    contactDesc: "Seedhe call karein, WhatsApp par turant rate poochein, ya form bharein — hamari team jaldi reply karegi.",
    lblCall: "Call Karein",
    lblEmail: "Business Email",
    lblAddress: "Shop Address & Time",
    formTitle: "Free Quote Maangein",
    formSub: "Apni service chunein aur short detail likhein.",
    lblName: "Aapka Naam *",
    lblPhone: "Phone / WhatsApp *",
    lblService: "Service Chunein *",
    lblMode: "Service Type",
    lblMessage: "Problem ya Project Detail",
    submitBtn: "Inquiry Bhejein",
    formNote: "Submit ke turant baad WhatsApp par direct bhejne ka option milega.",
    successTitle: "Inquiry Ready Hai!",
    successRefLabel: "Reference ID:",
    sendWaBtn: "WhatsApp par Bhejein",
    newInquiryBtn: "Ek Aur Inquiry Karein",

    footerAbout: "Computer & laptop repair/sales, printer service, toner refilling, networking, website, logo aur professional email ke liye aapka trusted partner.",
    footerHardware: "Hardware Services",
    footerDigital: "Digital Services",
    footerContact: "Contact"
  }
};

/* ==========================================================
   Helpers & Hydration
   ========================================================== */
function buildWhatsappUrl(message) {
  const defaultMsg =
    message ||
    `Hello ${SITE_CONFIG.brandName}, I would like to inquire about your IT & Digital services.`;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(defaultMsg)}`;
}

function hydrateConfig() {
  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.getAttribute("data-config");
    if (SITE_CONFIG[key]) {
      el.textContent = SITE_CONFIG[key];
    }
  });

  document.querySelectorAll("[data-phone-link]").forEach((el) => {
    el.setAttribute("href", `tel:${SITE_CONFIG.phoneRaw}`);
  });

  document.querySelectorAll("[data-email-link]").forEach((el) => {
    el.setAttribute("href", `mailto:${SITE_CONFIG.email}`);
  });

  document.querySelectorAll("[data-whatsapp-link]").forEach((el) => {
    el.setAttribute("href", buildWhatsappUrl());
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* ==========================================================
   Language Switcher (EN / Hinglish)
   ========================================================== */
function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.documentElement.lang = lang === "hi" ? "hi-Latn" : "en";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });

  try {
    localStorage.setItem("apextech_lang", lang);
  } catch {
    /* ignore storage errors in restricted contexts */
  }
}

/* ==========================================================
   Service Filtering & Booking Pre-fill
   ========================================================== */
function setServiceFilter(filter) {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    const active = btn.getAttribute("data-filter") === filter;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  document.querySelectorAll(".service-card").forEach((card) => {
    const cat = card.getAttribute("data-category");
    const show = filter === "all" || cat === filter;
    card.classList.toggle("is-hidden", !show);
    if (show) {
      card.classList.add("is-visible");
    }
  });
}

function prefillAndScrollToBooking(serviceName) {
  const form = document.getElementById("bookingForm");
  const success = document.getElementById("formSuccess");
  const select = document.getElementById("serviceSelect");
  const contact = document.getElementById("contact");

  if (form && success) {
    form.hidden = false;
    success.hidden = true;
  }

  if (select && serviceName) {
    const match = Array.from(select.options).find(
      (opt) => opt.value === serviceName
    );
    if (match) {
      select.value = serviceName;
      select.classList.remove("invalid");
    }
  }

  if (contact) {
    contact.scrollIntoView({ behavior: "smooth" });
  }

  setTimeout(() => {
    document.getElementById("custName")?.focus({ preventScroll: true });
  }, 450);
}

/* ==========================================================
   Form Validation & WhatsApp Handoff
   ========================================================== */
function initBookingForm() {
  const form = document.getElementById("bookingForm");
  const success = document.getElementById("formSuccess");
  const summary = document.getElementById("successSummary");
  const refIdEl = document.getElementById("refId");
  const sendWaBtn = document.getElementById("sendWhatsappBtn");
  const resetBtn = document.getElementById("resetFormBtn");

  if (!form || !success) return;

  function setError(inputId, errId, msg) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errId);
    if (input) input.classList.toggle("invalid", Boolean(msg));
    if (err) err.textContent = msg;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("custName").value.trim();
    const phone = document.getElementById("custPhone").value.trim();
    const service = document.getElementById("serviceSelect").value.trim();
    const mode = document.getElementById("serviceMode").value;
    const message = document.getElementById("custMessage").value.trim();

    let valid = true;

    if (name.length < 2) {
      setError("custName", "errName", "Please enter your name.");
      valid = false;
    } else {
      setError("custName", "errName", "");
    }

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      setError("custPhone", "errPhone", "Please enter a valid 10-digit phone number.");
      valid = false;
    } else {
      setError("custPhone", "errPhone", "");
    }

    if (!service) {
      setError("serviceSelect", "errService", "Please select a service.");
      valid = false;
    } else {
      setError("serviceSelect", "errService", "");
    }

    if (!valid) return;

    const refId = "AT-" + Math.floor(100000 + Math.random() * 900000);
    const waText = [
      `Hello ${SITE_CONFIG.brandName}!`,
      `Ref ID: ${refId}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      `Mode: ${mode}`,
      message ? `Details: ${message}` : ""
    ]
      .filter(Boolean)
      .join("\n");

    summary.textContent = `Thanks ${name}! Your request for "${service}" (${mode}) is ready. Click below to send it directly to our team on WhatsApp for the fastest response.`;
    refIdEl.textContent = refId;
    sendWaBtn.setAttribute("href", buildWhatsappUrl(waText));

    form.hidden = true;
    success.hidden = false;
  });

  ["custName", "custPhone", "serviceSelect"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("input", () => {
      el.classList.remove("invalid");
      const errMap = {
        custName: "errName",
        custPhone: "errPhone",
        serviceSelect: "errService"
      };
      const errEl = document.getElementById(errMap[id]);
      if (errEl) errEl.textContent = "";
    });
  });

  resetBtn?.addEventListener("click", () => {
    form.reset();
    form.hidden = false;
    success.hidden = true;
  });
}

/* ==========================================================
   Mobile Navigation, Header Shadow & Scroll Reveals
   ========================================================== */
function initUI() {
  const header = document.getElementById("siteHeader");
  const menuBtn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");

  window.addEventListener(
    "scroll",
    () => {
      header?.classList.toggle("scrolled", window.scrollY > 12);
    },
    { passive: true }
  );

  menuBtn?.addEventListener("click", () => {
    const expanded = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!expanded));
    if (drawer) drawer.hidden = expanded;
  });

  drawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuBtn?.setAttribute("aria-expanded", "false");
      drawer.hidden = true;
    });
  });

  // Language toggle buttons
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  // Service filters
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setServiceFilter(btn.getAttribute("data-filter"));
    });
  });

  // Strip jump links that also set filter
  document.querySelectorAll("[data-filter-jump]").forEach((link) => {
    link.addEventListener("click", () => {
      setServiceFilter(link.getAttribute("data-filter-jump"));
    });
  });

  // Book / Inquire buttons across cards, spotlights, packages & footer
  document.querySelectorAll("[data-book-service]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      prefillAndScrollToBooking(btn.getAttribute("data-book-service"));
    });
  });

  document.querySelectorAll("[data-book-link]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      prefillAndScrollToBooking(link.getAttribute("data-book-link"));
    });
  });

  // Scroll reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  hydrateConfig();
  initUI();
  initBookingForm();

  let savedLang = "en";
  try {
    const stored = localStorage.getItem("apextech_lang");
    if (stored === "en" || stored === "hi") {
      savedLang = stored;
    }
  } catch {
    /* ignore */
  }
  applyLanguage(savedLang);
});
