import type { ReactNode } from 'react';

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
            <p className="footer__name">EMBODIED / LAB</p>
            <p className="footer__role">UNDERGRADUATE PORTFOLIO</p>
          </div>
        </div>

        <p className="footer__note">
          CONTENT UPDATED · 未提供的信息标注为「敬请期待」
        </p>

        <p className="footer__copy">
          © {year} · BLUE PROTOCOL / BUILT FOR GITHUB PAGES
        </p>
      </div>
    </footer>
  );
}
