import type { Metadata } from "next";

export const SITE = "https://www.cityactivations.com";

const previews = {
  "city-activations": "City Activations. City events, waterfronts and tourism. An aerial view of The Urban Slide downtown.",
  "destination-marketing": "Destination marketing for cities. A boat at the holiday light tunnel on Lake Austin.",
  "lake-austin": "Lake Austin conversation report. Illustration of a boat on Lake Austin at the Pennybacker Bridge.",
};

export const homeCopy = {
  title: "City Activations | City Events & Destination Marketing",
  description: "We help cities plan events, run waterfront programs and reach visitors through local partnerships, paid media and social listening.",
};

export function siteMetadata({ title, description, path, preview = "city-activations" }: {
  title: string;
  description: string;
  path?: string;
  preview?: keyof typeof previews;
}): Metadata {
  const url = path ? new URL(path, SITE).href : undefined;
  const image = { url: SITE + "/brand/" + preview + "-social.jpg", alt: previews[preview] };
  return {
    title,
    description,
    ...(url && { alternates: { canonical: url } }),
    openGraph: {
      type: "website",
      siteName: "City Activations",
      locale: "en_US",
      title,
      description,
      url,
      images: [{ ...image, width: 1200, height: 630, type: "image/jpeg" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
