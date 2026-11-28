import type { ReactNode } from 'react';
import AnnounceBar from './AnnounceBar';
import FloatingNav from './FloatingNav';
import SiteFooter from '@/components/ap/SiteFooter';

/**
 * Chrome for pages that have moved to the Califyai-style layer.
 *
 * Same footer as the rest of the site — only the header differs, because the
 * floating pill has to sit over the hero's gradient rather than on a white bar
 * above it. Pages still on PageShell are unaffected.
 */
export default function CxShell({ children }: { children: ReactNode }) {
  return (
    <div className="ap-root">
      <AnnounceBar />
      <FloatingNav />
      <main className="-mt-[74px] pt-[74px]">{children}</main>
      <SiteFooter />
    </div>
  );
}
