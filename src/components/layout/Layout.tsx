import { Outlet } from 'react-router-dom';
import { Container } from './Container';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { ProfileSidebar } from './ProfileSidebar';
import { ScrollToTop } from './ScrollToTop';

export function Layout() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-bg text-text">
      <ScrollToTop />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:border focus:border-border focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-text focus:shadow-sm"
      >
        Skip to main content
      </a>
      <Navbar />
      <div className="flex-1">
        <Container className="py-10 sm:py-14">
          <div className="grid gap-10 lg:grid-cols-[16.5rem_minmax(0,1fr)] lg:gap-14">
            <ProfileSidebar />
            <main id="main-content" className="min-w-0">
              <Outlet />
            </main>
          </div>
        </Container>
      </div>
      <Footer />
    </div>
  );
}
