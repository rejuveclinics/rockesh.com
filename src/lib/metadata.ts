import type { Metadata } from "next";

const BASE_TITLE = "ROCKESH | Disciplined Residential Development";
const BASE_DESCRIPTION = "Rockesh handles acquisition, development, and project execution across high-value residential properties with discipline and precision.";

export function createMetadata(overrides: Partial<Metadata> = {}): Metadata {
  return {
    title: overrides.title ?? BASE_TITLE,
    description: overrides.description ?? BASE_DESCRIPTION,
    openGraph: {
      title: (overrides.title as string) ?? BASE_TITLE,
      description: (overrides.description as string) ?? BASE_DESCRIPTION,
      type: "website",
      ...(overrides.openGraph ?? {}),
    },
    ...overrides,
  };
}
