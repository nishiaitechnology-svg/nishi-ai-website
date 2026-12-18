/**
 * Nishi AI Innovation and Technology — Site Configuration
 * -------------------------------------------------------
 * Single source of truth for company details, official contact links,
 * Udyam registration, and SITE_URL.
 *
 * If any optional contact value is set to "", the UI hides that element
 * automatically instead of showing a dead link.
 */
window.NISHI_CONFIG = {
  COMPANY_NAME: "Nishi AI Innovation and Technology",
  SHORT_NAME: "Nishi AI",
  TAGLINE: "Innovation Beyond the Foundation",
  FOUNDER_NAME: "Voshini",

  /**
   * Placeholder production URL used alongside sitemap.xml and robots.txt
   * until you connect your live domain.
   */
  SITE_URL: "https://nishiaitechnology-svg.github.io/nishi-ai-website",

  /**
   * Official enquiry and communication channels.
   * All Enquire / Apply / Get Started / Message buttons open LINKEDIN_URL
   * in a new tab (target="_blank" rel="noopener noreferrer").
   */
  LINKEDIN_URL: "https://www.linkedin.com/company/nishi-ai-innovation-and-technology/",
  WHATSAPP_NUMBER: "919344332147",
  WHATSAPP_URL: "https://wa.me/919344332147",
  EMAIL: "nishiai.technology@gmail.com",

  /**
   * MSME / Udyam registration details (displayed in footer and About page).
   */
  UDYAM_NUMBER: "UDYAM-TN-31-0119963",
  UDYAM_NOTE:
    "Udyam registration is not government approval or accreditation of our services, internships or certificates."
};
