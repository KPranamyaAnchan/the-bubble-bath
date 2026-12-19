import Script from "next/script";
import { site } from "@/lib/data";

// Microsoft Clarity (heatmaps and session recordings), loaded once for the whole site from the
// layout. It only runs on the live domain, so local and test copies don't send data.
// It also tags booking clicks so Clarity can filter recordings by them:
//   call_click (phone links), whatsapp_click (WhatsApp links), book_open (any "Book" button).
// The Privacy Policy (app/privacy) names Clarity: update it if this changes.
const snippet = `
if (location.hostname === "thebubblebath.in") {
  (function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
  })(window, document, "clarity", "script", "${site.clarityId}");
  document.addEventListener("click", function (e) {
    var el = e.target instanceof Element ? e.target.closest("a, button") : null;
    if (!el) return;
    var href = el.getAttribute("href") || "";
    var name = href.indexOf("tel:") === 0 ? "call_click"
      : href.indexOf("wa.me") !== -1 ? "whatsapp_click"
      : el.getAttribute("aria-haspopup") === "dialog" ? "book_open" : "";
    if (name) window.clarity("event", name);
  });
}`;

export default function Clarity() {
  return (
    // Not id="clarity": an element with that id would become window.clarity and break the tag.
    <Script id="ms-clarity-init" strategy="afterInteractive">
      {snippet}
    </Script>
  );
}
