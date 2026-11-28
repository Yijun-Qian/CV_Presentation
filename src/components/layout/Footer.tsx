import type { ReactNode } from 'react';
import { profile } from '@/data/mock';
import { PlaceholderText } from '@/utils/placeholders';

export function Footer(): ReactNode {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__ident">
          <span className="footer__mark" aria-hidden="true">
            ◇
          </span>
          <div>
            <p className="footer__name">
              <PlaceholderText text={profile.name} />
            </p>
            <p className="footer__role">{profile.role}</p>
          </div>
        </div>

        <p className="footer__note">
          MOCK DATA · 内容替换入口 <code>src/data/mock</code>
        </p>

        <p className="footer__copy">
          © {year} · BLUE PROTOCOL / BUILT FOR GITHUB PAGES
        </p>
      </div>
    </footer>
  );
}
