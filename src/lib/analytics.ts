import { track } from "@vercel/analytics";

export const analytics = {
  // Top of funnel
  landingView: () => track("landing_view"),
  ctaClick: (location: string) => track("cta_click", { location }),
  
  // Middle of funnel
  builderView: () => track("builder_view"),
  sectionComplete: (section: string) => track("section_complete", { section }),
  
  // AI features
  aiEnhanceStart: (type: string) => track("ai_enhance_start", { type }),
  aiEnhanceComplete: (type: string) => track("ai_enhance_complete", { type }),
  
  // Bottom of funnel
  exportClick: () => track("export_click"),
  
  // Revenue events
  pricingView: () => track("pricing_view"),
  checkoutStart: (plan: string) => track("checkout_start", { plan }),
  purchaseComplete: (plan: string, amount: number) => 
    track("purchase_complete", { plan, amount }),
};
