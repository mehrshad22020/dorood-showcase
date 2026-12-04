/* Generates r7/index.html from tools/index.template.html + the single
   sources of truth (src/data/faq.json, src/data/plans.json).
   Run: node tools/gen-index.mjs — re-run after any FAQ/price change. */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const faqDoc = JSON.parse(readFileSync(join(root, "src/data/faq.json"), "utf8"));
const faq = faqDoc.faq;
const plansDoc = JSON.parse(readFileSync(join(root, "src/data/plans.json"), "utf8"));
const plans = plansDoc.plans;

const faqEntities = faq.map((f) => ({
  "@type": "Question",
  name: f.q,
  acceptedAnswer: { "@type": "Answer", text: f.a },
}));

const products = plans.map((p) => ({
  "@type": "Product",
  name: `درود — ${p.displayName}`,
  brand: { "@type": "Brand", name: "درود" },
  offers: {
    "@type": "Offer",
    priceCurrency: "IRR",
    // IRR = تومان × 10
    price: String(p.priceMonthlyToman * 10),
    availability: "https://schema.org/InStock",
    url: "https://doroodapp.ir/#pricing",
  },
}));

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://doroodapp.ir/#website",
      url: "https://doroodapp.ir/",
      name: "درود",
      inLanguage: "fa",
    },
    {
      "@type": "Organization",
      "@id": "https://doroodapp.ir/#org",
      url: "https://doroodapp.ir/",
      name: "درود",
      description:
        "پلتفرم فارسی کلاس زنده برای مدارس: کلاس زنده، حضور و غیاب خودکار، وایت‌برد، ضبط تا ۴۰ روز، فقط با مرورگر — روی سرور داخل ایران.",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+98-21-9100-0000",
        contactType: "customer support",
        hoursAvailable: "Sa-Th 09:00-18:00",
        areaServed: "IR",
        availableLanguage: "fa",
      },
    },
    ...products,
    { "@type": "FAQPage", mainEntity: faqEntities },
  ],
};

const template = readFileSync(join(root, "tools/index.template.html"), "utf8");
const html = template.replace(
  "__JSON_LD__",
  JSON.stringify(graph, null, 2).replace(/<\//g, "<\\/"),
);
writeFileSync(join(root, "index.html"), html);
console.log(`index.html written: ${faq.length} FAQ entities, ${products.length} Product offers`);
