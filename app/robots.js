import { personalInfo } from "../data/mock";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${personalInfo.siteUrl}/sitemap.xml`,
  };
}
