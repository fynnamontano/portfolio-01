/* =====================================================================
   SITE SETTINGS  -  edit the text between the quotes. Do not remove
   the commas, quotes or brackets.
   ===================================================================== */
window.SITE = {
  name: "Fynna Montaño",
  fullName: "Fynna Keith E. Montaño",
  title: "Digital Marketing & Media Campaign Specialist",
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
    casual: "images/profile/casual.webp"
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

  // ---- Home page ----
  hero: {
    eyebrow: "Digital Marketing & Media Campaign Specialist · Dubai, UAE",
    headline: "Meta Ads, email and lead generation for real estate and e-commerce.",
    lead: "Nearly 10 years planning, launching and optimising paid media, email, SMS and WhatsApp campaigns for UAE real estate, e-commerce and B2B technology brands. Right now I manage AED 609K in Meta Ads spend for Dubai off-plan launches.",
    // the line under the headline that types itself out
    promptLead: "I help brands",
    typed: [
      "generate property leads with Meta Ads.",
      "turn email and WhatsApp into lower-cost lead channels.",
      "run email and SMS flows for Shopify stores.",
      "report on CPL, CTR and conversions, and act on them."
    ],
    pills: ["Social Media", "Meta Ads", "Email & SMS", "Automation", "Lead Generation", "Analytics"]
  },

  // Results strip directly under the hero. Only numbers from the CV.
  results: [
    { value: "AED 609K", label: "Meta Ads spend managed in 2026" },
    { value: "4,598", label: "Meta Ads leads for Dubai off-plan launches" },
    { value: "AED 133", label: "Average cost per Meta lead" },
    { value: "AED 47", label: "Cost per email lead, Nov 2026" },
    { value: "$928K", label: "Email & SMS revenue for 21 Shopify stores" },
    { value: "14.8x", label: "Revenue for every $1 of email & SMS spend" }
  ],
  resultsNote: "Springfield Properties, Jun – Dec 2026. AN & Associates Klaviyo and Yotpo stores, Dec 2024 – Nov 2025.",

  // Numbers shown on the home page. "count" animates; "suffix" is added after it.
  stats: [
    { count: 10, suffix: "", label: "Years in digital marketing" },
    { count: 30, suffix: "+", label: "Shopify brands managed" },
    { count: 5, suffix: "", label: "Industries served" },
    { count: 3, suffix: "", label: "Languages spoken" }
  ],

  about: {
    heading: "A hands-on marketer with broad campaign experience.",
    paragraphs: [
      "I am a Digital Marketing & Media Campaign Specialist in Dubai. I run Meta Ads lead generation, email, SMS and WhatsApp campaigns, and the reporting that tells us where to move budget next.",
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
  footerTagline: "Digital Marketing & Media Campaign Specialist · Meta Ads · Email · Lead generation"
};
