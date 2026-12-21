import { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { CertificationsStrip } from './components/CertificationsStrip';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServiceAreaPage } from './pages/ServiceAreaPage';
import { CitySeoPageView } from './pages/CitySeoPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { getCityByRoute } from './data/citiesData';
import { HOME_FAQS } from './data/siteData';
import { applyPageSeo } from './utils/seo';

function normalizeRoute(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export default function App() {
  const [route, setRoute] = useState<string>(() => normalizeRoute(window.location.pathname));

  const navigate = useCallback((nextRoute: string) => {
    const normalized = normalizeRoute(nextRoute);
    if (normalized !== window.location.pathname) {
      window.history.pushState({}, '', normalized);
    }
    setRoute(normalized);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const cityPage = getCityByRoute(route);

    if (cityPage) {
      applyPageSeo({
        title: cityPage.seoTitle,
        description: cityPage.metaDescription,
        route: cityPage.route,
        city: cityPage,
        breadcrumbs: [
          { name: 'Accueil', route: '/' },
          { name: 'Zone d’intervention', route: '/zone-intervention' },
          { name: `Rénovation ${cityPage.name}`, route: cityPage.route },
        ],
        faqs: cityPage.faqs,
      });
      return;
    }

    switch (route) {
      case '/renovation-interieure':
        applyPageSeo({
          title: 'Rénovation intérieure, cuisine & salle de bains (94) | SKartRenov',
          description:
            'Rénovation complète, salle de bains, cuisine sur mesure, électricité, plomberie, plâtrerie, revêtements sols/murs, menuiseries et isolation à Boissy-Saint-Léger (94).',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Rénovation intérieure', route: '/renovation-interieure' },
          ],
        });
        break;
      case '/facade-exterieurs':
        applyPageSeo({
          title: 'Façade, ITE & aménagements extérieurs (94) | SKartRenov',
          description:
            'Ravalement de façade, isolation thermique par l’extérieur (ITE), terrasses bois/dalles, clôtures, portails électriques et portes de garage dans le Val-de-Marne.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Façade & extérieurs', route: '/facade-exterieurs' },
          ],
        });
        break;
      case '/realisations':
        applyPageSeo({
          title: 'Réalisations & exemples de projets | SKartRenov',
          description:
            'Découvrez des exemples de travaux de rénovation intérieure, salle de bains, cuisine sur mesure, façade / ITE et aménagements extérieurs dans le Val-de-Marne (94).',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Réalisations', route: '/realisations' },
          ],
        });
        break;
      case '/zone-intervention':
        applyPageSeo({
          title: 'Zone d’intervention Val-de-Marne (94) | SKartRenov',
          description:
            'SKartRenov intervient autour de Boissy-Saint-Léger et Sucy-en-Brie : Limeil-Brévannes, Marolles-en-Brie, Villecresnes, Santeny, Bonneuil-sur-Marne et Créteil.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Zone d’intervention', route: '/zone-intervention' },
          ],
        });
        break;
      case '/contact-devis':
        applyPageSeo({
          title: 'Contact & Devis – SKartRenov Boissy-Saint-Léger (94)',
          description:
            'Présentez votre projet de rénovation à SKartRenov (Boissy-Saint-Léger, 94470). Téléphone : 06 15 98 89 58 · E-mail : sergiy2476@gmail.com.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Contact & Devis', route: '/contact-devis' },
          ],
        });
        break;
      case '/mentions-legales':
        applyPageSeo({
          title: 'Mentions légales & confidentialité | SKartRenov',
          description:
            'Mentions légales et politique de confidentialité de l’EURL SKARTRENOV (SIREN 880 842 380), entreprise de rénovation à Boissy-Saint-Léger (94470).',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Mentions légales', route: '/mentions-legales' },
          ],
        });
        break;
      default:
        applyPageSeo({
          title: 'SKartRenov – Entreprise de rénovation à Boissy-Saint-Léger (94)',
          description:
            'SKartRenov réalise vos travaux de rénovation intérieure et extérieure à Boissy-Saint-Léger, Sucy-en-Brie et dans le Val-de-Marne (94). Contact : 06 15 98 89 58.',
          route: '/',
          faqs: HOME_FAQS,
        });
        break;
    }
  }, [route]);

  const renderPage = () => {
    const cityPage = getCityByRoute(route);
    if (cityPage) {
      return <CitySeoPageView city={cityPage} onNavigate={navigate} />;
    }

    switch (route) {
      case '/renovation-interieure':
        return <ServicesPage mode="interieur" onNavigate={navigate} />;
      case '/facade-exterieurs':
        return <ServicesPage mode="exterieur" onNavigate={navigate} />;
      case '/realisations':
        return <ProjectsPage onNavigate={navigate} />;
      case '/zone-intervention':
        return <ServiceAreaPage onNavigate={navigate} />;
      case '/contact-devis':
        return <ContactPage onNavigate={navigate} />;
      case '/mentions-legales':
        return <LegalPage onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#232323]">
      <Header currentRoute={route} onNavigate={navigate} overlay={route === '/'} />
      <main className="flex-1">{renderPage()}</main>
      <CertificationsStrip />
      <Footer onNavigate={navigate} />
      <MobileStickyBar onNavigate={navigate} />
    </div>
  );
}
