import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { PublicLayout } from '../layouts/PublicLayout';
import { LoadingState } from '../../shared/components/LoadingState';
import { ROUTES } from '../../shared/constants/routes';

const HomePage = lazy(() => import('../../modules/visitor/pages/HomePage'));
const AboutPage = lazy(() => import('../../modules/visitor/pages/AboutPage'));
const DojosPage = lazy(() => import('../../modules/visitor/pages/DojosPage'));
const DojoDetailsPage = lazy(() => import('../../modules/visitor/pages/DojoDetailsPage'));
const AchievementsPage = lazy(() => import('../../modules/visitor/pages/AchievementsPage'));
const AchievementDetailsPage = lazy(
  () => import('../../modules/visitor/pages/AchievementDetailsPage'),
);
const NewsPage = lazy(() => import('../../modules/visitor/pages/NewsPage'));
const NewsDetailsPage = lazy(() => import('../../modules/visitor/pages/NewsDetailsPage'));
const EventsPage = lazy(() => import('../../modules/visitor/pages/EventsPage'));
const EventDetailsPage = lazy(() => import('../../modules/visitor/pages/EventDetailsPage'));
const SubEventDetailsPage = lazy(() => import('../../modules/visitor/pages/SubEventDetailsPage'));
const GalleryPage = lazy(() => import('../../modules/visitor/pages/GalleryPage'));
const AlbumDetailsPage = lazy(() => import('../../modules/visitor/pages/AlbumDetailsPage'));
const VideoDetailsPage = lazy(() => import('../../modules/visitor/pages/VideoDetailsPage'));
const ContactPage = lazy(() => import('../../modules/visitor/pages/ContactPage'));
const FaqsPage = lazy(() => import('../../modules/visitor/pages/FaqsPage'));
const NotFoundPage = lazy(() => import('../../modules/visitor/pages/NotFoundPage'));

export function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingState label="Loading page" />}>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path={ROUTES.HOME} element={<HomePage />} />
            <Route path={ROUTES.ABOUT} element={<AboutPage />} />
            <Route path={ROUTES.DOJOS} element={<DojosPage />} />
            <Route path={ROUTES.DOJO_DETAILS} element={<DojoDetailsPage />} />
            <Route path={ROUTES.ACHIEVEMENTS} element={<AchievementsPage />} />
            <Route path={ROUTES.ACHIEVEMENT_DETAILS} element={<AchievementDetailsPage />} />
            <Route path={ROUTES.NEWS} element={<NewsPage />} />
            <Route path={ROUTES.NEWS_DETAILS} element={<NewsDetailsPage />} />
            <Route path={ROUTES.EVENTS} element={<EventsPage />} />
            <Route path={ROUTES.EVENT_DETAILS} element={<EventDetailsPage />} />
            <Route path={ROUTES.SUB_EVENT_DETAILS} element={<SubEventDetailsPage />} />
            <Route path={ROUTES.GALLERY} element={<GalleryPage />} />
            <Route path={ROUTES.GALLERY_ALBUM_DETAILS} element={<AlbumDetailsPage />} />
            <Route path={ROUTES.GALLERY_VIDEO_VIEW} element={<VideoDetailsPage />} />
            <Route path={ROUTES.CONTACT} element={<ContactPage />} />
            <Route path={ROUTES.FAQS} element={<FaqsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
