import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { PublicLayout } from '../layouts/PublicLayout';
import { LoadingState } from '../../shared/components/LoadingState';
import { ROUTES } from '../../shared/constants/routes';
import { ProtectedRoute } from '../../modules/association-admin/components/ProtectedRoute';
import { AdminLayout } from '../../modules/association-admin/layouts/AdminLayout';
import { AuthProvider } from '../../modules/association-admin/providers/AuthProvider';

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
const AdminLoginPage = lazy(() => import('../../modules/association-admin/pages/AdminLoginPage'));
const ForgotPasswordPage = lazy(
  () => import('../../modules/association-admin/pages/ForgotPasswordPage'),
);
const ResetPasswordPage = lazy(
  () => import('../../modules/association-admin/pages/ResetPasswordPage'),
);
const FaqModerationPage = lazy(
  () => import('../../modules/association-admin/pages/FaqModerationPage'),
);
const ContactEnquiriesPage = lazy(
  () => import('../../modules/association-admin/pages/ContactEnquiriesPage'),
);
const RegisterPage = lazy(() => import('../../modules/association-admin/pages/RegisterPage'));
const SettingsPage = lazy(() => import('../../modules/association-admin/pages/SettingsPage'));
const HomeCmsPage = lazy(() => import('../../modules/association-admin/pages/HomeCmsPage'));
const AboutCmsPage = lazy(() => import('../../modules/association-admin/pages/AboutCmsPage'));
const DojosCmsPage = lazy(() => import('../../modules/association-admin/pages/DojosCmsPage'));
const AchievementsCmsPage = lazy(
  () => import('../../modules/association-admin/pages/AchievementsCmsPage'),
);
const NewsCmsPage = lazy(() => import('../../modules/association-admin/pages/NewsCmsPage'));
const EventsCmsPage = lazy(() => import('../../modules/association-admin/pages/EventsCmsPage'));
const GalleryCmsPage = lazy(() => import('../../modules/association-admin/pages/GalleryCmsPage'));
const DashboardPage = lazy(() => import('../../modules/association-admin/pages/DashboardPage'));
const UsersPage = lazy(() => import('../../modules/association-admin/pages/UsersPage'));
const RolesPermissionsPage = lazy(
  () => import('../../modules/association-admin/pages/RolesPermissionsPage'),
);
const PermissionManagementPage = lazy(
  () => import('../../modules/association-admin/pages/PermissionManagementPage'),
);
const ActivityLogPage = lazy(() => import('../../modules/association-admin/pages/ActivityLogPage'));
const AccountPage = lazy(() => import('../../modules/association-admin/pages/AccountPage'));

export function AppRouter() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Suspense fallback={<LoadingState label="Loading page" />}>
          <Routes>
            <Route path={ROUTES.ADMIN_LOGIN} element={<AdminLoginPage />} />
            <Route path="/admin/register" element={<RegisterPage />} />
            <Route path={ROUTES.ADMIN_FORGOT_PASSWORD} element={<ForgotPasswordPage />} />
            <Route path={ROUTES.ADMIN_RESET_PASSWORD} element={<ResetPasswordPage />} />
            <Route element={<ProtectedRoute />}>
              <Route
                path={ROUTES.ADMIN_HOME}
                element={<Navigate to="/admin/dashboard" replace />}
              />
              <Route element={<AdminLayout />}>
                <Route path="/admin/dashboard" element={<DashboardPage />} />
                <Route path="/admin/account" element={<AccountPage />} />
                <Route path="/admin/users" element={<UsersPage />} />
                <Route path="/admin/roles" element={<RolesPermissionsPage />} />
                <Route path="/admin/permissions" element={<PermissionManagementPage />} />
                <Route path="/admin/audit" element={<ActivityLogPage />} />
                <Route path="/admin/home" element={<HomeCmsPage />} />
                <Route path="/admin/about" element={<AboutCmsPage />} />
                <Route path="/admin/dojos" element={<DojosCmsPage />} />
                <Route path="/admin/achievements" element={<AchievementsCmsPage />} />
                <Route path="/admin/news" element={<NewsCmsPage />} />
                <Route path="/admin/events" element={<EventsCmsPage />} />
                <Route path="/admin/gallery" element={<GalleryCmsPage />} />
                <Route path="/admin/contact" element={<ContactEnquiriesPage />} />
                <Route path="/admin/faqs" element={<FaqModerationPage />} />
                <Route path="/admin/settings" element={<SettingsPage />} />
              </Route>
            </Route>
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
      </AuthProvider>
    </BrowserRouter>
  );
}
