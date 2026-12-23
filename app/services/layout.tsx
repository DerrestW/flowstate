import { siteMetadata } from "@/lib/siteMetadata";

export const metadata = siteMetadata({
  path: "/services",
  title: "Event Production & Marketing Services | City Activations",
  description: "Plan an event with help on permits, staffing, ticketing and promotion. See how our team works with local creators, media outlets and tourism partners.",
});

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
