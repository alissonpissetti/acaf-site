import type { ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SiteFooter } from '../components/SiteFooter';
import { BrandLogo } from '../components/BrandLogo';
import { SaudeLogo } from '../saude/SaudeLogo';
import '../saude/saude.css';

type LegalLayoutProps = {
  children: ReactNode;
};

/**
 * Documentos legais abertos a partir da saúde (?de=saude) usam a marca da saúde
 * (sem "by ACAF") e voltam para /saude. Sem o parâmetro, mantém o layout do bem-estar.
 */
export function LegalLayout({ children }: LegalLayoutProps) {
  const [params] = useSearchParams();
  const saude = params.get('de') === 'saude';
  const home = saude ? '/saude' : '/';
  const legalQuery = saude ? '?de=saude' : '';
  return (
    <div className="site-page site-page--legal" data-area={saude ? 'saude' : undefined}>
      <header className="legal-shell-header site-container site-container--header">
        {saude ? (
          <Link to={home} aria-label="movly. saúde, início">
            <SaudeLogo height={30} />
          </Link>
        ) : (
          <Link to="/" aria-label="movly. by ACAF Brasil, início">
            <BrandLogo variant="purple" height={37} />
          </Link>
        )}
        <nav className="legal-shell-header__links" aria-label="Legal">
          <Link to={"/termos-de-uso" + legalQuery}>Termos de uso</Link>
          <Link to={"/politica-de-privacidade" + legalQuery}>Privacidade</Link>
          <Link to={home}>Voltar ao site</Link>
        </nav>
      </header>
      <main className="legal-shell-main site-container">{children}</main>
      <SiteFooter area={saude ? 'saude' : 'bemestar'} />
    </div>
  );
}
