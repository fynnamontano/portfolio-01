/* =====================================================================
   CASE STUDIES
   "id" is used in the page address (case.html?id=shopify-email), so use
   lowercase letters and dashes only, and keep it unique.
   "gallery" lists image file names from images/work (can be empty []).
   "logos" shows official platform logos on the card when there is no cover image.
   Put the logo files in  images/logos  (e.g. linkedin.svg) and list the file names.
   If a file is missing, the card simply shows the platform names instead.
   "results" are big numbers shown on the page. Only add numbers you can
   back up with a report or screenshot.
   "outcome" is the one-line result shown on the card and under "Result".
   "captions" (optional) gives each gallery image a caption, in order.
   ===================================================================== */
window.CASES = [
  {
    id: "shopify-email",
    tag: "Email & lifecycle marketing",
    industry: "Multi-brand e-commerce",
    title: "Email and SMS marketing for 35 Shopify stores",
    summary: "Campaigns, newsletters and automated flows for online stores selling fashion, footwear, home décor, drinkware, pet accessories, car accessories, gifts and craft kits.",
    outcome: "In 12 months my 35 stores made $3.6M from email and SMS, about $24 for every $1 of spend and fees. December 2024 alone brought in $1.09M.",
    period: "Oct 2022 – May 2026",
    role: "Email Marketing Specialist, AN & Associates",
    platforms: ["Klaviyo", "Yotpo SMS", "Shopify"],
    challenge: "Each store needed steady promotions and lifecycle flows on its own seasonal calendar, across very different products and audiences, from apparel and slippers to lamps and car accessories.",
    approach: [
      "Built and maintained automated flows, newsletters and promotional campaigns in Klaviyo and Yotpo SMS.",
      "Segmented audiences so offers matched customer behaviour.",
      "Ran A/B tests to improve engagement, conversions and email revenue.",
      "Wrote the email copy, and reported KPIs and actionable insights to clients."
    ],
    results: [
      { value: "$3.6M", label: "Email & SMS revenue, Dec 2024 – Nov 2025" },
      { value: "24x", label: "Revenue vs. spend and fees" },
      { value: "$1.09M", label: "Revenue in December 2024, holiday season" },
      { value: "35", label: "Shopify stores I ran" }
    ],
    gallery: ["analytics-flows-performance-summary-email-marketing.webp", "analytics-klaviyo-email-marketing-analytics.webp", "analytics-revenue-analytics-sms-marketing-yotpo.webp", "email-flash-sale.webp", "email-holiday-sale.webp", "email-big-sale.webp", "ecommerce-banners-grid.webp"],
    captions: [
      "Klaviyo flow report: revenue, opens and clicks for the top automated flows.",
      "Klaviyo campaign schedule for one of the stores.",
      "Yotpo SMS report: revenue, spend, ROI and orders from SMS campaigns.",
      "Flash sale campaign email for a Shopify brand.",
      "Holiday sale campaign email, part of a seasonal calendar.",
      "Promotional sale email with one main call to action.",
      "E-commerce banners made for email headers and the store's homepage."
    ],
    cover: "email-flash-sale.webp"
  },
  {
    id: "uae-real-estate",
    tag: "Multi-channel lead generation",
    industry: "UAE real estate",
    title: "Lead generation for Dubai off-plan launches",
    summary: "Email, WhatsApp, SMS, social media and paid campaigns for a Dubai property developer's off-plan launches.",
    outcome: "5,381 leads in five months across paid ads, email and WhatsApp. Email brought 216 qualified leads at AED 237 each, about 6.6x cheaper than a qualified lead from paid ads (AED 1,562). WhatsApp added 268 leads, 70 of them qualified.",
    period: "Jun 2026 – Present (results 10 Jul – 14 Dec 2026)",
    role: "Digital Marketing Specialist, Springfield Properties LLC",
    platforms: ["Mailchimp", "MailerLite", "GetResponse", "Kit", "WhatsApp & SMS", "Social media", "Landing pages", "Meta Ads Manager", "Canva"],
    challenge: "Off-plan launches need a steady flow of buyer enquiries. Paid ads bring volume, but each qualified buyer from ads cost over AED 1,500, so the other channels had to bring in serious buyers for less.",
    approach: [
      "Built email, SMS and WhatsApp campaigns, social media content and landing pages for each launch.",
      "Set up 10 email marketing agents in under six months, with daily email auditing and reporting.",
      "Supported the paid campaigns with audience targeting, retargeting and budget monitoring.",
      "Tracked every channel with UTM and KPI reports, and recommended where to move budget next."
    ],
    results: [
      { value: "5,381", label: "Leads across paid ads, email and WhatsApp" },
      { value: "515", label: "Email leads, 216 of them qualified" },
      { value: "AED 237", label: "Per qualified email lead, vs AED 1,562 from paid ads" },
      { value: "AED 33", label: "Per email lead in Oct 2026 (275 leads)" },
      { value: "900K+", label: "Emails sent across 7 lists in 1 – 14 Dec" }
    ],
    gallery: [],
    cover: ""
  },
  {
    id: "email-testing",
    tag: "Testing & reporting",
    industry: "Legal marketing",
    title: "Email A/B testing, reporting and recommendations",
    summary: "A quarterly email calendar, a subject-line test and a report with prioritised next steps.",
    outcome: "The winning subject line reached a 28% open rate against 22%, and the client got seven next steps.",
    period: "Quarter-one campaign cycle",
    role: "Email marketing and reporting",
    platforms: ["Email marketing platform", "Excel / Google Sheets"],
    challenge: "The client did not know which subject lines and email formats worked best, or what to change next.",
    approach: [
      "Built the quarterly content calendar with themes and audiences.",
      "Tested two subject lines and compared open and click-through rates.",
      "Compared four email formats and reported the best send times.",
      "Wrote seven recommendations for the next round."
    ],
    results: [
      { value: "28% vs 22%", label: "Open rate, winning vs. other subject line" },
      { value: "4", label: "Email formats compared" },
      { value: "7", label: "Recommendations delivered" }
    ],
    gallery: ["report-ab-testing.webp", "report-campaign-summary.webp", "report-recommendations.webp", "report-email-calendar.webp"],
    captions: [
      "A/B test results: open and click-through rate for each subject line.",
      "Campaign summary comparing the four email formats.",
      "The seven recommendations, in priority order.",
      "Quarterly email calendar with themes and audiences."
    ],
    cover: "report-ab-testing.webp"
  },
  {
    id: "social-growth",
    tag: "Social media growth",
    industry: "Events & community brand",
    title: "Growing reach on Instagram, Threads and Facebook",
    summary: "Content planning and weekly analytics tracking across three platforms.",
    outcome: "205K views in one month, up 862%, with 64% of views from people who did not follow the brand yet.",
    period: "Snapshot from portfolio reports",
    role: "Social media management",
    platforms: ["Instagram", "Threads", "Facebook", "Meta Business Suite"],
    challenge: "The brand needed visibility and followers beyond its existing audience.",
    approach: [
      "Planned and published a mix of posts, stories and reels.",
      "Tracked views, follower growth and non-follower reach every week.",
      "Used the trends to decide which content types to repeat."
    ],
    results: [
      { value: "205K", label: "Reels and post views in March" },
      { value: "+862%", label: "Views vs. the previous month" },
      { value: "64%", label: "Views from non-followers" },
      { value: "+143", label: "New followers in the month" }
    ],
    gallery: ["ig-monthly-recap.webp", "ig-views-30-days.webp", "threads-followers-growth.webp", "threads-profile-views.webp", "fb-followers-growth.webp", "fb-content-views.webp"],
    captions: [
      "Instagram monthly recap: views, reach and top content.",
      "Instagram views over 30 days, split by followers and non-followers.",
      "Threads follower growth.",
      "Threads profile views.",
      "Facebook follower growth.",
      "Facebook content views."
    ],
    cover: "ig-monthly-recap.webp"
  },
  {
    id: "b2b-linkedin",
    tag: "B2B social media strategy",
    industry: "Technology & IT services",
    title: "LinkedIn and social marketing for a technology firm",
    summary: "Brand awareness and B2B lead generation for a technology firm and its IT recruitment brand.",
    outcome: "A LinkedIn growth strategy and content calendar for each service line, with monthly performance reports tied to sales goals.",
    period: "Jan 2025 – May 2026",
    role: "Marketing & Social Media Team Lead, The Virtual IT Professional / Interprit",
    platforms: ["LinkedIn", "LinkedIn Ads", "Social channels"],
    challenge: "Reach decision makers and candidates in a technical, crowded market, where generic posts get ignored.",
    approach: [
      "Led social media and content strategy for brand awareness and B2B lead generation.",
      "Planned the LinkedIn growth strategy and content calendars, and supported paid advertising and audience targeting.",
      "Managed planning, scheduling, publishing and monthly performance reporting.",
      "Worked with internal teams so marketing matched sales and business goals."
    ],
    results: [],
    gallery: ["interprit-03.webp", "interprit-07.webp", "interprit-08.webp", "analytics-linkedin-campaign-manager-sample.webp"],
    captions: [
      "\"Be like Bert\" comic series. Goal: make Azure integration services memorable in the feed.",
      "Story-led post on proof-of-concept work, from the same series.",
      "Results-led post with delivery figures shown as a chart.",
      "LinkedIn Campaign Manager view with impressions, clicks and spend."
    ],
    cover: "interprit-03.webp"
  },
  {
    id: "brand-strategy",
    tag: "Brand & strategy proposals",
    industry: "Skincare and financial education",
    title: "Social media audits and strategy proposals",
    summary: "Brand audits with platform improvements, content pillars and a three-month action plan.",
    outcome: "Each brand got a ready-to-use plan: content pillars, sample captions and a month-by-month action plan.",
    period: "Selected proposals",
    role: "Strategy and creative",
    platforms: ["Canva", "Meta Business Suite"],
    challenge: "Small brands needed a clear, practical plan to improve their presence and attract the right audience.",
    approach: [
      "Audited social profiles, website and current marketing.",
      "Defined the target market and a style guide.",
      "Recommended improvements per platform, plus ads and funnel ideas.",
      "Built content pillars with sample captions and a month-by-month action plan."
    ],
    results: [],
    gallery: ["skincare-proposal-cover.webp", "branding-proposal-deck.webp", "strategy-proposal-deck.webp", "content-pillars-mockup.webp"],
    captions: [
      "Skincare brand proposal cover.",
      "Branding proposal: audit findings and style guide.",
      "Strategy deck: platform improvements, ads and funnel ideas.",
      "Content pillars with sample captions."
    ],
    cover: "branding-proposal-deck.webp"
  }
];
