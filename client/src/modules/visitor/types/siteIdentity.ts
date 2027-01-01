export interface SiteLogo {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface SiteIdentityContent {
  logo: SiteLogo;
  associationName: string;
  shortName: string;
  tagline: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSocialLink {
  label: string;
  url: string;
}

export interface FooterContent {
  exploreHeading: string;
  exploreLinks: FooterLink[];
  contactHeading: string;
  contactLinkLabel: string;
  contactLinkHref: string;
  socialHeading: string;
  socialLinks: FooterSocialLink[];
  rightsReservedLabel: string;
}
