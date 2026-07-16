import { createFileRoute } from "@tanstack/react-router";
import { RevenueLeakDetector } from "@/components/revenue-leak-detector";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Revenue Leak Detector for Med Spas — Evovisions" },
      { name: "description", content: "Take the 90-second scorecard and discover where your med spa is leaking revenue from missed calls, slow replies, and cold leads." },
      { property: "og:title", content: "Revenue Leak Detector for Med Spas — Evovisions" },
      { property: "og:description", content: "Find your med spa's revenue leaks in 90 seconds." },
      { property: "og:url", content: "https://medsparevenueleakdetector.lovable.app/" },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/ee5528b6-fac0-4018-8c85-c84d81658c15/id-preview-74664995--992847e1-f05c-47eb-85f3-c2033d9e2a91.lovable.app-1781664618960.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Revenue Leak Detector for Med Spas — Evovisions" },
      { name: "twitter:description", content: "Find your med spa's revenue leaks in 90 seconds." },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/ee5528b6-fac0-4018-8c85-c84d81658c15/id-preview-74664995--992847e1-f05c-47eb-85f3-c2033d9e2a91.lovable.app-1781664618960.png" },
    ],
    links: [{ rel: "canonical", href: "https://medsparevenueleakdetector.lovable.app/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Revenue Leak Detector",
          url: "https://medsparevenueleakdetector.lovable.app/",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Evovisions",
          url: "https://medsparevenueleakdetector.lovable.app/",
          logo: "https://medsparevenueleakdetector.lovable.app/favicon.ico",
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <RevenueLeakDetector />;
}
