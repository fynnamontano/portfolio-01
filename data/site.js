/* =====================================================================
   SITE SETTINGS  -  edit the text between the quotes. Do not remove
   the commas, quotes or brackets.
   ===================================================================== */
window.SITE = {
  name: "Fynna Montaño",
  fullName: "Fynna Keith E. Montaño",
  title: "Digital Marketing Specialist",
  location: "Dubai, United Arab Emirates",

  // ---- CONTACT (every button on the website uses these) ----
  email: "fynnamontano@gmail.com",
  whatsapp: "971504238869",            // digits only, with country code, no + or spaces
  phoneDisplay: "+971 50 423 8869",
  linkedin: "https://www.linkedin.com/in/fynnamontano/",
  whatsappMessage: "Hi Fynna, I found your website and would like to discuss a marketing project.",

  // ---- CV file (replace the file in /cv to update) ----
  cvFile: "cv/Fynna-Montano-CV.pdf",

  // ---- Images (replace the file with the same name, or change the path) ----
  // casual = the photo on the About page
  images: {
    casual: "images/profile/casual.webp",
    // the first screen: your photo with the background removed (transparent .webp or .png)
    cutout: "images/profile/cutout.webp",
    // frames of the cut-out photo turning left to right, swapped as you scroll (leave [] to turn it off)
    turn: Array.from({length: 13}, (_, i) => "images/profile/turn/t" + String(i).padStart(2, "0") + ".webp")
  },

  // ---- Navigation (label + file name) ----
  nav: [
    { label: "Home", href: "index.html" },
    { label: "About", href: "about.html" },
    { label: "Services", href: "services.html" },
    { label: "Experience", href: "experience.html" },
    { label: "Portfolio", href: "portfolio.html" },
    { label: "Case Studies", href: "case-studies.html" },
    { label: "Testimonials", href: "testimonials.html" },
    { label: "Contact", href: "contact.html" }
  ],

  // ---- First screen: your name and photo ----
  intro: {
    tagline: "I help e-commerce and real estate brands grow with email, social media and campaigns that sell.",
    chips: ["Email & SMS", "Social Media", "E-commerce", "Real Estate"],
    badge: "$3.6M email & SMS revenue in 2025"
  },

  // ---- Home page ----
  hero: {
    eyebrow: "Digital Marketing Specialist · Dubai, UAE",
    headline: "Email, social media and campaigns that sell, for e-commerce and real estate.",
    lead: "Nearly 10 years of email and SMS marketing, social media and digital campaigns for e-commerce stores, UAE real estate and B2B technology brands. I plan the campaign, build it, and report on what it brought in.",
    // the line under the headline that types itself out
    promptLead: "I help brands",
    typed: [
      "turn email and SMS into a steady revenue channel.",
      "run social media that people actually stop for.",
      "bring in property leads across email, WhatsApp and ads.",
      "report on what each campaign brought in, and act on it."
    ],
    pills: ["Email & SMS", "Social Media", "E-commerce", "Real Estate", "Lead Generation", "Analytics"]
  },

  // Results strip directly under the hero. Only numbers from the CV.
  results: [
    { value: "35", label: "Shopify stores run on email and SMS" },
    { value: "$3.6M", label: "Email & SMS revenue in 12 months" },
    { value: "24x", label: "Revenue for every $1 of email & SMS spend" },
    { value: "5,381", label: "Property leads for Dubai launches, Jul – Dec 2026" },
    { value: "6.6x", label: "Cheaper qualified leads from email than paid ads" },
    { value: "10", label: "Years in digital marketing" }
  ],
  resultsNote: "AN & Associates email and SMS stores, Dec 2024 – Nov 2025. Springfield Properties, 10 Jul – 14 Dec 2026.",

  // Numbers shown on the home page. "count" animates; "suffix" is added after it.
  stats: [
    { count: 10, suffix: "", label: "Years in digital marketing" },
    { count: 35, suffix: "", label: "Shopify stores managed" },
    { count: 5, suffix: "", label: "Industries served" },
    { count: 3, suffix: "", label: "Languages spoken" }
  ],

  about: {
    heading: "A hands-on marketer with broad campaign experience.",
    paragraphs: [
      "I am a Digital Marketing Specialist in Dubai. I run email, SMS and WhatsApp marketing, social media and digital campaigns, and the reporting that shows what is working and what to change next.",
      "My background spans e-commerce brands, technology and IT staffing businesses, real estate marketing and agency clients. I have worked across different markets and business types, handling both the creative and the operational sides of digital marketing.",
      "I enjoy connecting the details of audience, message, channel, creative and performance data, so marketing activity supports clear business goals."
    ],
    values: [
      { title: "Strategy first", text: "Every campaign starts with the audience, the goal and the channel that fits." },
      { title: "Creative and operational", text: "I design the assets and also run the platforms, schedules and reports behind them." },
      { title: "Measured and improved", text: "I track KPIs, test variations and turn the numbers into practical next steps." }
    ]
  },

  // Industries (About page)
  industries: ["E-commerce & Shopify", "Technology & IT staffing", "Real estate (UAE)", "Skincare & wellness", "Agencies & professional services"],

  // Tools (shown on Home and About)
  tools: [
    "Meta Ads Manager", "Meta Business Suite", "Klaviyo", "Mailchimp", "MailerLite", "GetResponse", "Omnisend",
    "ActiveCampaign", "SendPulse", "Kit", "Zoho", "Yotpo SMS", "WATI", "HubSpot", "Zoho CRM", "Zapier",
    "Shopify", "WooCommerce", "WordPress", "Unbounce", "Netlify", "Amazon Seller Central", "Cin7", "Faire",
    "Canva", "CapCut", "Adobe Photoshop", "ChatGPT", "Claude", "Google Gemini", "Excel", "Google Sheets", "UTM Tracking"
  ],

  // Tools grouped by job (About section). Matches the CV.
  toolGroups: [
    ["Advertising", ["Meta Ads Manager", "Meta Business Suite"]],
    ["Email, SMS & WhatsApp", ["Klaviyo", "Mailchimp", "MailerLite", "GetResponse", "Omnisend", "ActiveCampaign", "SendPulse", "Kit", "Zoho", "Yotpo SMS", "WATI"]],
    ["CRM & automation", ["HubSpot", "Zoho CRM", "Zapier"]],
    ["Web & e-commerce", ["WordPress", "Shopify", "WooCommerce", "Unbounce", "Netlify", "Amazon Seller Central"]],
    ["Creative & AI", ["Canva", "CapCut", "Adobe Photoshop", "ChatGPT", "Claude", "Google Gemini"]],
    ["Reporting", ["Excel", "Google Sheets", "UTM tracking", "KPI reports (CPL, CTR, conversion)"]]
  ],

  education: {
    degree: "BS Business Administration, Major in Financial Management",
    school: "Notre Dame of Dadiangas University",
    years: "2015 – 2019",
    highlights: ["100% Academic Scholar", "Business Plan Competition Champion"],
    certifications: ["TESDA NC III Bookkeeping", "Civil Service Commission Professional Eligibility"],
    languages: "English (fluent), Tagalog and Cebuano"
  },

  // Shown in the contact card. UAE recruiters screen on these first.
  visa: "UAE Employment Visa",
  notice: "30 days",

  contactIntro: "Open to digital marketing opportunities in the UAE and international markets. Tell me about your brand, goals and timeline and I will get back to you.",
  footerTagline: "Digital Marketing Specialist · Email & SMS · Social media · E-commerce · Real estate"
};
