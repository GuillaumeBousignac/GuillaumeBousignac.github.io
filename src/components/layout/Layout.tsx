import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router';
import { ui } from '../../data/content';
import { BottomNav } from './BottomNav';
import { Footer } from './Footer';
import { MobileTopBar } from './MobileTopBar';
import { Nav } from './Nav';
import { ReadingProgress } from './ReadingProgress';
import styles from './Layout.module.css';

export function Layout() {
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const firstRender = useRef(true);

  // Changement de page : retour en haut et focus sur le contenu (lecteurs d'écran, clavier).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div className={styles.shell}>
      <a className={styles.skip} href="#contenu">
        {ui.skipLink}
      </a>
      <ReadingProgress />
      <Nav />
      <MobileTopBar />
      <main ref={mainRef} id="contenu" tabIndex={-1} className={styles.main}>
        <Outlet />
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
}
