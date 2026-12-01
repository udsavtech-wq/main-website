/** Free-licence photos from Pexels (https://www.pexels.com/license/). Sources: docs/IMAGE-CREDITS.md */
export const photos = {
  homeHero: { src: "/images/home-hero.jpg", alt: "Three professionals smiling during a meeting around a table" },
  about: { src: "/images/about.jpg", alt: "A bright, open office with desks and computers" },
  staffing: { src: "/images/staffing.jpg", alt: "Two people shaking hands across a desk" },
  sap: { src: "/images/sap.jpg", alt: "A team reviewing printed business charts together" },
  consulting: { src: "/images/consulting.jpg", alt: "Two colleagues reviewing code on a laptop" },
  careers: { src: "/images/careers.jpg", alt: "A software professional working with multiple screens" },
  technology: { src: "/images/technology.jpg", alt: "Hands typing on a laptop beside monitors showing code" },
  industries: { src: "/images/industries.jpg", alt: "A long warehouse aisle with tall storage racks" },
  engagement: { src: "/images/engagement.jpg", alt: "An overhead view of a team meeting around a wooden table" },
} as const;

export type Photo = (typeof photos)[keyof typeof photos];
