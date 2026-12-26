export interface ProjectScreen {
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  /** 'product' is a Vinerals project. 'research' is earlier work experience at McGill. */
  kind: 'product' | 'research';
  client: string;
  industry: 'healthcare' | 'food-systems' | 'sustainability' | 'non-profit' | 'other';
  services: string[];
  year: string;
  status?: 'live' | 'beta' | 'in-development';
  partner?: string;
  partnerUrl?: string;
  externalUrl?: string;
  image?: string;
  imageAlt?: string;
  /** App icon, shown beside the title. */
  icon?: string;
  /** Phone screens, shown whole on the project's page. */
  screens?: readonly ProjectScreen[];
  description: string;
  challenge?: string;
  solution?: string;
  results?: {
    metric: string;
    value: string;
    description: string;
  }[];
  technologies?: string[];
  features?: string[];
  tags?: string[];
}
