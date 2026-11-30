import type { Localized } from "@/data/projects";

export type Testimonial = {
  /** Person's name as they agreed to be credited. */
  name: string;
  role: Localized;
  quote: Localized;
  /** Optional portrait (square, ~192 px, in public/img/testimonials). Initials otherwise. */
  photo?: string;
  /** Optional link to the related case study (project slug). */
  project?: string;
  /**
   * Draft content (invented text to preview the design). Placeholders are shown in
   * local dev and Vercel previews, but NEVER in production — publishing invented
   * reviews as real ones would mislead visitors. Replace them with real quotes
   * (with the client's consent) and remove this flag.
   */
  placeholder?: boolean;
};

// Order = display order in the scrolling band.
export const testimonials: Testimonial[] = [
  {
    name: "Gaëlle & Joël",
    role: { en: "Newlyweds", fr: "Jeunes mariés" },
    quote: {
      en: "Our guests are still talking about the invitation. The site was beautiful, easy to use on any phone, and the e-tickets made the welcome on the big day effortless.",
      fr: "Nos invités parlent encore de l’invitation. Le site était magnifique, simple à utiliser sur n’importe quel téléphone, et les e-billets ont rendu l’accueil du grand jour très fluide.",
    },
    project: "gaelle-joel",
  },
  {
    name: "Gemmimah Noutat",
    role: { en: "Voice professional", fr: "Professionnelle des métiers de la voix" },
    photo: "/img/testimonials/gemmimah-noutat.webp",
    quote: {
      en: "This software is a real gem for content creators! I could apply several fonts directly to my text, without having to cut and paste the part to change like with other tools. It really saves time. BRAVO 👏🏿",
      fr: "Ce logiciel est une vraie pépite pour les créateurs de contenu ! J’ai pu appliquer plusieurs polices directement à mon texte, sans avoir à couper-coller la partie à modifier comme sur les autres outils. Ça fait vraiment gagner du temps. BRAVO 👏🏿",
    },
    project: "pasteefy",
  },
  {
    name: "M. Eric Tchagop",
    role: { en: "CEO, Kaylang Group", fr: "CEO de Kaylang Group" },
    quote: {
      en: "ZignnnIt gave NovaSup an identity that matches our ambitions. The brand guidelines are clear and our whole team now communicates with one consistent voice.",
      fr: "ZignnnIt a donné à NovaSup une identité à la hauteur de nos ambitions. La charte est claire et toute notre équipe communique désormais d’une seule voix.",
    },
    project: "novasup",
  },
];

/** Placeholders are hidden on the production deployment (VERCEL_ENV is set by Vercel). */
export function visibleTestimonials(): Testimonial[] {
  const isProduction = process.env.VERCEL_ENV === "production";
  return testimonials.filter((t) => !(isProduction && t.placeholder));
}
