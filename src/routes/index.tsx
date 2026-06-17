import { createFileRoute } from "@tanstack/react-router";
import { RevenueLeakDetector } from "@/components/revenue-leak-detector";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Revenue Leak Detector for Med Spas — Evovisions" },
      { name: "description", content: "Take the 90-second scorecard and discover where your med spa is leaking revenue from missed calls, slow replies, and cold leads." },
      { property: "og:title", content: "Revenue Leak Detector for Med Spas — Evovisions" },
      { property: "og:description", content: "Find your med spa's revenue leaks in 90 seconds." },
    ],
  }),
  component: Index,
});

function Index() {
  return <RevenueLeakDetector />;
}
