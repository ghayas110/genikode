// Price strings for blog copy, read from src/data/pricing.ts so posts never
// contradict the Services page. Change prices in pricing.ts only.
import { formatTierPrice, getPricing, HOURLY_RATE_RANGE, WEBSITE_STARTING_PRICE, APP_STARTING_PRICE, type ServicePricing } from "@/data/pricing";

const get = (id: string): ServicePricing => {
  const p = getPricing(id);
  if (!p) throw new Error(`Missing pricing entry: ${id}`);
  return p;
};

const web = get("website-development");
const app = get("mobile-app-development");
const sw = get("custom-software");
const ux = get("ui-ux");
const dev = get("dedicated-developers");

const price = (p: ServicePricing, i: number) => formatTierPrice(p.tiers[i]);
const time = (p: ServicePricing, i: number) => p.tiers[i].timeline ?? "";

export const P = {
  webFrom: WEBSITE_STARTING_PRICE,
  webStarter: price(web, 0),
  webBusiness: price(web, 1),
  webApp: price(web, 2),
  webStarterTime: time(web, 0),
  webBusinessTime: time(web, 1),
  webAppTime: time(web, 2),

  appFrom: APP_STARTING_PRICE,
  appMvp: price(app, 0),
  appBusiness: price(app, 1),
  appComplex: price(app, 2),
  appMvpTime: time(app, 0),
  appBusinessTime: time(app, 1),
  appComplexTime: time(app, 2),

  swFrom: `$${sw.tiers[0].min.toLocaleString("en-US")}`,
  swSingle: price(sw, 0),
  swErp: price(sw, 1),
  swSingleTime: time(sw, 0),
  swErpTime: time(sw, 1),

  uxAudit: price(ux, 0),
  uiDesign: price(ux, 1),
  prototype: price(get("prototyping"), 0),
  discovery: price(get("strategy"), 0),
  logo: price(get("logo-design"), 0),
  seo: price(get("seo"), 0),

  hourly: HOURLY_RATE_RANGE,
  dedicated: price(dev, 1),
};

/** Typical agency hourly rates by region — approximate market ranges, labelled as such wherever shown. */
export const regionalRates = {
  caption: "Typical agency hourly rates by region, 2027 (approximate market ranges — individual quotes vary)",
  head: ["Region", "Typical hourly rate (USD)"],
  rows: [
    ["United States & Canada", "$100 – $200"],
    ["UK & Western Europe", "$80 – $150"],
    ["Eastern Europe", "$40 – $80"],
    ["Latin America", "$35 – $70"],
    ["South Asia (incl. Pakistan)", "$20 – $50"],
  ],
};

export const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

/** A share of the lowest and highest price in a mobile app tier, e.g. yearly upkeep at 15-20%. */
export const appShare = (tier: number, low: number, high: number) => {
  const { min, max = min } = app.tiers[tier];
  return `${usd(min * low)} to ${usd(max * high)}`;
};
