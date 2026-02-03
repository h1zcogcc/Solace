import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const HomePage = lazy(() => import('../pages/home/page'));
const ProgrammeOverviewPage = lazy(() => import('../pages/programme-overview/page'));
const PackagesPage = lazy(() => import('../pages/packages/page'));
const AboutPage = lazy(() => import('../pages/about/page'));
const EgyptGuidePage = lazy(() => import('../pages/egypt-guide/page'));
const FAQPage = lazy(() => import('../pages/faq/page'));
const ApplyPage = lazy(() => import('../pages/apply/page'));
const PrivacyPolicyPage = lazy(() => import('../pages/privacy-policy/page'));
const NotFoundPage = lazy(() => import('../pages/NotFound'));

const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/programme-overview',
    element: <ProgrammeOverviewPage />,
  },
  {
    path: '/packages',
    element: <PackagesPage />,
  },
  {
    path: '/about',
    element: <AboutPage />,
  },
  {
    path: '/egypt-guide',
    element: <EgyptGuidePage />,
  },
  {
    path: '/faq',
    element: <FAQPage />,
  },
  {
    path: '/apply',
    element: <ApplyPage />,
  },
  {
    path: '/privacy-policy',
    element: <PrivacyPolicyPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];

export default routes;
