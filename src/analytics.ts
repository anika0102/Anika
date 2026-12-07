// Private, cookie-free visitor stats with GoatCounter (https://www.goatcounter.com).
// Nothing is shown on the page. Set `analytics.goatcounter` in data/portfolio.ts to turn it on.
import { analytics } from "./data/portfolio";

declare global {
  interface Window {
    goatcounter?: { count?: (o: { path: string; title?: string; event?: boolean }) => void };
  }
}

// never count local development
const enabled = () => !!analytics.goatcounter && !/^(localhost|127\.|192\.168\.)/.test(window.location.hostname);

export function initAnalytics() {
  if (!enabled() || document.querySelector("script[data-goatcounter]")) return;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.dataset.goatcounter = `https://${analytics.goatcounter}.goatcounter.com/count`;
  document.head.appendChild(s);
}

// count an action, e.g. track("nova-open"); no personal data is sent
export function track(name: string) {
  if (enabled()) window.goatcounter?.count?.({ path: name, title: name, event: true });
}
