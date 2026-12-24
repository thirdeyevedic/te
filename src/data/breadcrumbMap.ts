/**
 * Breadcrumbs for detail routes that predate the shared page contract.
 *
 * PageHero uses this only when a page does not pass its own crumbs, so
 * contract-driven pages keep their explicit trails. It fills the gap on the
 * bespoke detail pages without touching their URLs or layouts.
 */
import type { Crumb } from "../utils/schema";
import { getDestination, destinations } from "./destinations";
import { getVenue } from "./venues";
import { ipEvents } from "./ipEvents";
import { productionServices } from "./production";
import { signatureEntries } from "./signatureEntries";

const HOME: Crumb = { label: "Home", href: "/" };
const titleCase = (slug: string) =>
  slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

const ABOUT_LABELS: Record<string, string> = {
  founder: "Founder",
  philosophy: "Philosophy",
  story: "Story",
  vision: "Vision",
};

const WEDDING_LABELS: Record<string, string> = {
  vedic: "Vedic Weddings",
  destination: "Destination Weddings",
  concepts: "Wedding Concepts",
};

/** Returns an empty array for pages that should not gain a trail. */
export function breadcrumbsForPath(pathname: string): Crumb[] {
  const path = pathname.replace(/\/+$/, "") || "/";
  const parts = path.split("/").filter(Boolean);

  // Bespoke capability / section pillars. Their PageHero passes explicit
  // breadcrumbs, so this only feeds the matching BreadcrumbList schema emitted
  // by BaseLayout — visible trails stay byte-identical.
  if (parts.length === 1 && parts[0] === "destinations") {
    return [HOME, { label: "Capabilities" }, { label: "Destinations" }];
  }
  if (parts.length === 1 && parts[0] === "production") {
    return [HOME, { label: "Capabilities" }, { label: "Film & Content Production" }];
  }
  if (parts.length === 1 && parts[0] === "ip-events") {
    return [HOME, { label: "Capabilities" }, { label: "IP Events" }];
  }
  if (parts[0] === "weddings" && parts[1] === "experiences" && parts.length === 2) {
    return [HOME, { label: "Capabilities" }, { label: "Signature Entries" }];
  }

  if (parts[0] === "about" && parts.length === 2) {
    return [HOME, { label: "About Us", href: "/about/" }, { label: ABOUT_LABELS[parts[1]] ?? titleCase(parts[1]) }];
  }

  if (parts[0] === "destinations" && parts.length === 2 && parts[1] === "india") {
    return [HOME, { label: "Destinations", href: "/destinations/" }, { label: "India" }];
  }

  if (parts[0] === "destinations" && parts.length === 3) {
    const country = getDestination(parts[1]);
    const venue = getVenue(parts[1], parts[2]);
    return [
      HOME,
      { label: "Destinations", href: "/destinations/" },
      { label: country?.name ?? titleCase(parts[1]), href: `/destinations/${parts[1]}/` },
      { label: venue?.name ?? titleCase(parts[2]) },
    ];
  }

  if (parts[0] === "ip-events" && parts.length === 2) {
    const ip = ipEvents.find((item) => item.id === parts[1]);
    return [
      HOME,
      { label: "IP Events", href: "/ip-events/" },
      { label: ip?.name ?? titleCase(parts[1]) },
    ];
  }

  if (parts[0] === "production" && parts.length === 2) {
    const service = productionServices.find((item) => item.id === parts[1]);
    return [
      HOME,
      { label: "Film & Content Production", href: "/production/" },
      { label: service?.name ?? titleCase(parts[1]) },
    ];
  }

  if (parts[0] === "weddings" && parts[1] === "experiences" && parts.length === 3) {
    const entry = signatureEntries.find((item) => item.slug === parts[2]);
    return [
      HOME,
      { label: "Weddings", href: "/weddings/" },
      { label: "Signature Entries", href: "/weddings/experiences/" },
      { label: entry?.title ?? titleCase(parts[2]) },
    ];
  }

  if (parts[0] === "weddings" && parts.length === 2) {
    return [
      HOME,
      { label: "Weddings", href: "/weddings/" },
      { label: WEDDING_LABELS[parts[1]] ?? titleCase(parts[1]) },
    ];
  }

  return [];
}

/** Used by the visual-semantics pass to label the destination family. */
export const destinationCount = destinations.length;
