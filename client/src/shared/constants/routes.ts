export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  DOJOS: '/dojos',
  DOJO_DETAILS: '/dojos/:slug',
  ACHIEVEMENTS: '/achievements',
  ACHIEVEMENT_DETAILS: '/achievements/:slug',
  NEWS: '/news',
  NEWS_DETAILS: '/news/:slug',
  EVENTS: '/events',
  EVENT_DETAILS: '/events/:slug',
  SUB_EVENT_DETAILS: '/events/:slug/sub-events/:subSlug',
  GALLERY: '/gallery',
  GALLERY_ALBUM_DETAILS: '/gallery/albums/:slug',
  GALLERY_VIDEO_VIEW: '/gallery/videos/:slug',
  CONTACT: '/contact',
  FAQS: '/faqs',
  ADMIN_LOGIN: '/admin/login',
  ADMIN_FORGOT_PASSWORD: '/admin/forgot-password',
  ADMIN_RESET_PASSWORD: '/admin/reset-password',
  ADMIN_HOME: '/admin',
} as const;

export const ADMIN_NAV_LABEL = 'Admin Login';
