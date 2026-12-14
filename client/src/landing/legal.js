// Legal pages (from pavakie.com). Blocks: h = heading, p = paragraph,
// ul = bullet list, see = "See also" links.
const UPDATED = "4 November 2026";
const CONTACT_LINE =
  "Pavakie, Sri Eshwar Tech Park, Sri Eshwar College of Engineering, Coimbatore - 641 202. Email support@pavakie.com or call +91 88703 07764.";

export const LEGAL_PAGES = {
  "terms-and-conditions": {
    title: "Terms & Conditions",
    updated: UPDATED,
    blocks: [
      { p: "These terms apply to your use of this website, operated by Pavakie. Use of Pavakie products is governed by the separate agreement signed with each customer. By using this website you agree to these terms." },
      { h: "Using this website" },
      { p: "You may browse this website and contact us for genuine business purposes. You agree not to:" },
      {
        ul: [
          "Send false, misleading or unlawful information through our forms",
          "Try to disrupt, overload or gain unauthorised access to the website",
          "Copy or reuse the website’s content for commercial purposes without our permission",
        ],
      },
      { h: "Content and ownership" },
      { p: "The text, product artwork and design of this website belong to Pavakie or are used with permission. Partner and customer logos belong to their owners and are shown with their permission. Product screens and dashboard figures shown on the site are illustrations of how the products work, not real customer data." },
      { h: "Information on this website" },
      { p: "We try to keep the website accurate and up to date, but it is provided for general information. Product features, availability and pricing are confirmed only in a written proposal or agreement." },
      { h: "Links to other websites" },
      { p: "Links to other websites (such as our social media pages) are provided for convenience. We are not responsible for their content or practices." },
      { h: "Limitation of liability" },
      { p: "To the extent permitted by law, Pavakie is not liable for any indirect or consequential loss arising from your use of this website." },
      { h: "Privacy" },
      { see: ["How we handle personal data is explained in our", ["Privacy Policy", "/privacy-policy"], "and", ["Cookie Policy", "/cookie-policy"], "."] },
      { h: "Governing law" },
      { p: "These terms are governed by the laws of India, and the courts at Coimbatore, Tamil Nadu have jurisdiction." },
      { h: "Contact" },
      { p: CONTACT_LINE },
    ],
  },

  "privacy-policy": {
    title: "Privacy Policy",
    updated: UPDATED,
    blocks: [
      { p: "This policy explains what personal data Pavakie (\"we\", \"us\") collects through this website, why we collect it, and the choices you have. It applies to this website only. Data processed inside our products is covered by the agreement with each customer." },
      { h: "What we collect" },
      { p: "We only collect personal data that you choose to send us through the “Book Your Free Demo” form:" },
      { ul: ["First and last name", "Email address", "Phone number (optional)", "Your message (optional)", "Your confirmation that you agree to this policy"] },
      { p: "We do not use analytics, advertising or tracking tools on this website, and we do not set cookies. Like any web server, our hosting provider may keep short-lived technical logs (such as IP address, browser type and time of request) for security and to keep the site running." },
      { h: "Why we use it" },
      { p: "We use the details you submit only to reply to your request, arrange a demo and follow up on it. Our legal basis is your consent, which you give by ticking the box on the form. We do not sell your data, use it for advertising, or add you to a newsletter." },
      { h: "Who we share it with" },
      { p: "Form submissions are emailed to our support inbox, which runs on Google Workspace, and a copy is stored in our database on Google Firebase (Google Cloud). Only the Pavakie team can access them. Our website is hosted on Google Firebase Hosting. These service providers process data on our behalf and may be located outside India. We do not share your data with anyone else unless the law requires it." },
      { h: "How long we keep it" },
      { p: "We keep demo requests for as long as needed to respond and follow up, and for no more than 24 months afterwards, unless you become a customer or ask us to delete them sooner." },
      { h: "Your rights" },
      { p: "Under India’s Digital Personal Data Protection Act, 2023 and other applicable laws, you can ask us to access, correct or erase your personal data, withdraw your consent at any time, and raise a grievance. To do any of these, contact us using the details below. Withdrawing consent doesn’t affect anything we did with your data before." },
      { h: "Security" },
      { p: "The website is served over HTTPS and form data is sent over encrypted connections. Access to submissions is limited to the Pavakie team members who handle enquiries." },
      { h: "Children" },
      { p: "This website is meant for businesses and institutions. Please don’t submit the form if you are under 18." },
      { h: "Changes to this policy" },
      { p: "If we change this policy, we’ll update it on this page and change the “Last updated” date above." },
      { h: "Contact and grievances" },
      { p: CONTACT_LINE },
      { see: ["See also our", ["Cookie Policy", "/cookie-policy"], "and", ["Terms & Conditions", "/terms-and-conditions"], "."] },
    ],
  },

  "cookie-policy": {
    title: "Cookie Policy",
    updated: UPDATED,
    blocks: [
      { p: "This page explains how the Pavakie website uses cookies and similar browser storage." },
      { h: "We don’t use tracking cookies" },
      { p: "This website does not set any cookies. We don’t use analytics, advertising, social media pixels or any other third-party tracking, and we don’t load content from other websites (all fonts and images are served from our own site)." },
      { h: "What is stored in your browser" },
      { p: "When you close the cookie notice, your browser remembers that choice using local storage, so the notice doesn’t appear on every page. It stores only that one setting, it never leaves your device, and it isn’t used to identify or track you." },
      { p: "You can clear it at any time by clearing your browser’s site data; the notice will simply appear again." },
      { h: "Links to other websites" },
      { p: "Our footer links to our Instagram, LinkedIn and X pages. Those sites have their own cookie and privacy policies, which apply once you visit them." },
      { h: "Changes" },
      { p: "If we ever add cookies (for example, analytics), we’ll update this page and ask for your consent first where the law requires it." },
      { h: "Contact" },
      { p: CONTACT_LINE },
      { see: ["See also our", ["Privacy Policy", "/privacy-policy"], "."] },
    ],
  },

  "accessibility-statement": {
    title: "Accessibility Statement",
    updated: UPDATED,
    blocks: [
      { p: "Pavakie wants this website to be usable by everyone, including people with disabilities. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA." },
      { h: "What we’ve done" },
      {
        ul: [
          "Clear headings and page landmarks on every page",
          "Text alternatives for meaningful images",
          "Form fields with visible labels, required-field markers and clear error messages",
          "Every link, button and form control can be reached and used with a keyboard",
          "Animations switch off when your device is set to reduce motion",
          "Pages adapt to small screens and zoom without content being cut off",
        ],
      },
      { h: "Known limitations" },
      { p: "Some illustrations (such as product screen mock-ups) are decorative and hidden from screen readers. On phones, the products page uses a swipe-and-scroll card row; the same products are listed with names and descriptions on each card." },
      { h: "Feedback" },
      { p: `If anything on this site is hard to use, please tell us and we’ll help. ${CONTACT_LINE} We aim to respond within five business days.` },
    ],
  },
};
