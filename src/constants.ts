export const CAMPAIGN_INFO = {
  client: "LG Electronics South Africa",
  campaignName: "LGC Promotion Period",
  period: "23 April - 06 July 2026",
  activeInvestment: "May & June 2026 Only",
  categories: ["Major Appliances (MS)", "Home Solutions (HS)"],
  totalBudget: "R150,000 (excl. VAT)",
  assetDeadline: "30 April 2026",
  reportDate: "6 July 2026",
};

export const BUDGET_ALLOCATION = [
  { item: "Sponsored Products MS", percentage: "30%", amount: "R45,000" },
  { item: "Sponsored Products HS", percentage: "30%", amount: "R45,000" },
  { item: "Homepage Banners", percentage: "20%", amount: "R30,000" },
  { item: "Category Takeovers", percentage: "12%", amount: "R18,000" },
  { item: "Retargeting/Display", percentage: "8%", amount: "R12,000" },
];

export const ASSET_REQUIREMENTS = [
  { category: "Sponsored Products", description: "MS Category - Primary Product Images", qty: "Per SKU", due: "2026-04-30", notes: "White background, 1:1, 85-95% fill" },
  { category: "Sponsored Products", description: "HS Category - Primary Product Images", qty: "Per SKU", due: "2026-04-30", notes: "White background, 1:1, 85-95% fill" },
  { category: "Homepage Banners", description: "Desktop Hero Banner (1920x600px)", qty: "2-3 variants", due: "2026-04-30", notes: "Web-optimized, max 300KB" },
  { category: "Category Takeover MS", description: "Header Banner (1920x400px)", qty: "1", due: "2026-04-30", notes: "Max 500KB" },
  { category: "Category Takeover HS", description: "Header Banner (1920x400px)", qty: "1", due: "2026-04-30", notes: "Max 500KB" },
];

export const TECHNICAL_SPECS = [
  { type: "Sponsored Products", name: "Primary Product Image", w: "600-2048", h: "600-2048", ratio: "1:1", format: "JPEG/PNG" },
  { type: "Homepage Banners", name: "Desktop Hero Banner", w: "1920", h: "600", ratio: "16:5", format: "JPEG/PNG" },
  { type: "Homepage Banners", name: "Mobile Banner", w: "750", h: "1000", ratio: "3:4", format: "JPEG/PNG" },
  { type: "Display", name: "Leaderboard", w: "728", h: "90", ratio: "~8:1", format: "JPEG/PNG/HTML5" },
];

export const KPIS = [
  { category: "Reach", metric: "Total Impressions", target: "2,500,000+" },
  { category: "Engagement", metric: "Click-Through Rate (CTR)", target: "1.2%+" },
  { category: "Performance", metric: "Return on Ad Spend (ROAS)", target: "5:1 minimum" },
  { category: "Brand", metric: "Brand Search Volume", target: "Monitor increase" },
];
