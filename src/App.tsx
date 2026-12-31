/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { PROJECTS, normalizeRoute, prefersReducedMotion } from './data/studioData';
import { SiteHeader } from './components/SiteHeader';
import { StudioDrawer } from './components/StudioDrawer';
import { SiteFooter } from './components/SiteFooter';
import { ElevationHud } from './components/ElevationHud';
import { StudioCursor } from './components/StudioCursor';
import { ProjectModal } from './components/ProjectModal';
import { ImageZoomLightbox, LightboxPayload } from './components/ImageZoomLightbox';
import { HomePage } from './pages/HomePage';
import { StudioPage } from './pages/StudioPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { ApproachPage } from './pages/ApproachPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<string>(() =>
    normalizeRoute(typeof window !== 'undefined' ? window.location.hash : '#/home')
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [modalProjectId, setModalProjectId] = useState<string | null>(null);
  const [lightboxPayload, setLightboxPayload] = useState<LightboxPayload | null>(null);

  const navigate = useCallback((targetRoute: string) => {
    const next = normalizeRoute(targetRoute);
    setCurrentRoute(next);
    setDrawerOpen(false);
    setModalProjectId(null);
    if (window.location.hash !== next) {
      try {
        window.history.replaceState(null, '', next);
      } catch {
        window.location.hash = next;
      }
    }
    try {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    } catch {
      window.scrollTo(0, 0);
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentRoute(normalizeRoute(window.location.hash));
      setDrawerOpen(false);
      setModalProjectId(null);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Scroll-reveal observer for architectural sections
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.bl-scroll-reveal'));
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    els.forEach((el) => observer.observe(el));

    // Ensure elements already above the fold reveal cleanly
    const t = window.setTimeout(() => {
      els.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.98) {
          el.classList.add('is-revealed');
        }
      });
    }, 120);

    return () => {
      window.clearTimeout(t);
      observer.disconnect();
    };
  }, [currentRoute]);

  const modalProject = modalProjectId
    ? PROJECTS.find((p) => p.id === modalProjectId) || null
    : null;

  const renderPage = () => {
    if (currentRoute.startsWith('#/projects/')) {
      const slug = currentRoute.slice('#/projects/'.length);
      return (
        <ProjectDetailPage
          projectId={slug}
          onNavigate={navigate}
          onOpenLightbox={setLightboxPayload}
        />
      );
    }
    switch (currentRoute) {
      case '#/studio':
        return <StudioPage onNavigate={navigate} />;
      case '#/projects':
        return (
          <ProjectsPage
            onNavigate={navigate}
            onOpenProjectModal={setModalProjectId}
          />
        );
      case '#/services':
        return <ServicesPage onNavigate={navigate} />;
      case '#/approach':
        return <ApproachPage onNavigate={navigate} />;
      case '#/contact':
        return <ContactPage />;
      case '#/home':
      default:
        return (
          <HomePage
            onNavigate={navigate}
            onOpenProjectModal={setModalProjectId}
          />
        );
    }
  };

  return (
    <div id="app-shell" className="relative w-full max-w-full overflow-x-clip min-h-screen flex flex-col">
      <StudioCursor />
      <ElevationHud currentRoute={currentRoute} />

      <SiteHeader
        currentRoute={currentRoute}
        onNavigate={navigate}
        onOpenDrawer={() => setDrawerOpen(true)}
        isDrawerOpen={drawerOpen}
      />

      <StudioDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onNavigate={navigate}
      />

      <main id="route-viewport" className="flex-1 w-full">
        {renderPage()}
      </main>

      <SiteFooter onNavigate={navigate} />

      <ProjectModal
        project={modalProject}
        onClose={() => setModalProjectId(null)}
        onNavigate={navigate}
        onSelectProject={setModalProjectId}
        onOpenLightbox={setLightboxPayload}
      />

      <ImageZoomLightbox
        payload={lightboxPayload}
        onClose={() => setLightboxPayload(null)}
      />
    </div>
  );
}
