import { personalInfo } from "../data/mock";

export default function sitemap() {
  return [{ url: personalInfo.siteUrl, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
