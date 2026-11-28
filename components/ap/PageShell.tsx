import type { ReactNode } from 'react';
import AnnounceBar from '@/components/cx/AnnounceBar';
import FloatingNav from '@/components/cx/FloatingNav';
import SiteFooter from './SiteFooter';

/**
 * Chrome shared by every marketing page.
 *
 * It carries the Califyai-style header now — the announcement strip and the
 * floating pill nav — because the alternative was migrating fourteen pages
 * one at a time and shipping a site where clicking any link changed the
 * design. Changing the shell moves all of them at once.
 *
 * CxShell is the same thing and stays as an alias so the homepage import
 * keeps working; there is no longer any difference between them.
 */
export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="ap-root">
      <AnnounceBar />
      <FloatingNav />
      <main className="-mt-[74px] pt-[74px]">{children}</main>
      <SiteFooter />
    </div>
  );
}
