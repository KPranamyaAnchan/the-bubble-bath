import Script from "next/script";
import { site } from "@/lib/data";

// Website analytics, loaded once for the whole site from the layout:
// - Microsoft Clarity (heatmaps and session recordings), project `site.clarityId`
// - Google Analytics 4 (visits, traffic sources), measurement ID `site.ga4Id`; skipped while empty
// Both only run on the live domain, so local and test copies don't send data.
// Booking clicks are sent to both as events:
//   call_click (phone links), whatsapp_click (WhatsApp links), book_open (any "Book" button).
// The Privacy Policy (app/privacy) names both tools: update it if this changes.
const snippet = `
if (location.hostname === "thebubblebath.in") {
  (function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
  })(window, document, "clarity", "script", "${site.clarityId}");

  var ga = "${site.ga4Id}";
  if (ga) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", ga);
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + ga;
    document.head.appendChild(s);
  }

  document.addEventListener("click", function (e) {
    var el = e.target instanceof Element ? e.target.closest("a, button") : null;
    if (!el) return;
    var href = el.getAttribute("href") || "";
    var name = href.indexOf("tel:") === 0 ? "call_click"
      : href.indexOf("wa.me") !== -1 ? "whatsapp_click"
      : el.getAttribute("aria-haspopup") === "dialog" ? "book_open" : "";
    if (!name) return;
    window.clarity("event", name);
    if (window.gtag) window.gtag("event", name);
  });
}`;

export default function Analytics() {
  return (
    // Not id="clarity": an element with that id would become window.clarity and break the tag.
    <Script id="analytics-init" strategy="afterInteractive">
      {snippet}
    </Script>
  );
}
