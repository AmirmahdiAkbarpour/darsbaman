import { Router } from './components/Router';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import {
  MathPage,
  SciencePage,
  ArabicPage,
  LiteraturePage,
  LanguagePage,
  ChessPage,
} from './pages/SubjectPages';
import {
  PrivateTeachingPage,
  ConsultingPage,
  ShopPage,
  ContactPage,
} from './pages/EmptyPages';

export default function App() {
  const routes = [
    { path: '/', component: <HomePage /> },
    { path: '/about', component: <AboutPage /> },
    { path: '/math', component: <MathPage /> },
    { path: '/science', component: <SciencePage /> },
    { path: '/arabic', component: <ArabicPage /> },
    { path: '/literature', component: <LiteraturePage /> },
    { path: '/language', component: <LanguagePage /> },
    { path: '/chess', component: <ChessPage /> },
    { path: '/private-teaching', component: <PrivateTeachingPage /> },
    { path: '/consulting', component: <ConsultingPage /> },
    { path: '/shop', component: <ShopPage /> },
    { path: '/contact', component: <ContactPage /> },
  ];

  return <Router routes={routes} />;
}
