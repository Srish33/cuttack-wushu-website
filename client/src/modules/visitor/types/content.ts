import type { AboutContent } from './about';
import type { Achievement } from './achievements';
import type { ContactContent } from './contact';
import type { Dojo } from './dojos';
import type { CalendarEvent } from './events';
import type { FaqItem } from './faqs';
import type { GalleryContent, PhotoAlbum, VideoItem } from './gallery';
import type { HomeContent } from './home';
import type { NewsArticle, OfficialAnnouncement } from './news';

export type {
  AboutCertificateContent,
  AboutContent,
  AboutHistoryMilestoneContent,
  AboutInfoCardContent,
  AboutMemberContent,
  AboutObjectiveContent,
} from './about';
export type { Achievement } from './achievements';
export type { ContactContent, ContactTopicOption } from './contact';
export type { Dojo } from './dojos';
export type { CalendarEvent, EventSubEvent } from './events';
export type { FaqItem } from './faqs';
export type { GalleryContent, PhotoAlbum, VideoItem } from './gallery';
export type {
  HomeAboutContent,
  HomeContent,
  HomeDemoEventContent,
  HomeDojosIntroContent,
  HomeFaqBandContent,
  HomeHeroButton,
  HomeHeroContent,
  HomeHighlightsContent,
  HomeWushuContent,
  PartnerItemContent,
  TestimonialItemContent,
} from './home';
export type { NewsArticle, OfficialAnnouncement } from './news';
export type { AlbumPhoto, PageHeroContent, PageIntroContent } from './shared';
export type {
  FooterContent,
  FooterLink,
  FooterSocialLink,
  SiteIdentityContent,
  SiteLogo,
} from './siteIdentity';

export interface VisitorContent {
  dojos: Dojo[];
  achievements: Achievement[];
  news: NewsArticle[];
  announcements: OfficialAnnouncement[];
  events: CalendarEvent[];
  albums: PhotoAlbum[];
  videos: VideoItem[];
  faqs: FaqItem[];
  home: HomeContent;
  about: AboutContent;
  contact: ContactContent;
  gallery: GalleryContent;
}
