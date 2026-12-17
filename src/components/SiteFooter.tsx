import { Link } from 'react-router-dom';
import { corporateLoginUrl, partnerLoginUrl, saudePortalUrl } from '../config/links';
import { BrandLogo } from './BrandLogo';
import { SaudeLogo } from '../saude/SaudeLogo';

/**
 * area="saude": rodapé dos documentos legais quando abertos a partir da saúde
 * (sem "by ACAF", links legais mantêm a origem e "voltar" leva a /saude).
 */
export function SiteFooter({ area = 'bemestar' }: { area?: 'bemestar' | 'saude' }) {
  const saude = area === 'saude';
  const home = saude ? '/saude' : '/';
  const legalQuery = saude ? '?de=saude' : '';
  return (
    <footer className="site-footer movly-grain">
      <div className="site-footer__grid">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            {saude ? <SaudeLogo height={44} tone="dark" /> : <BrandLogo variant="lime" height={50} />}
            <p>{saude ? 'cuidado de verdade, pelo benefício da sua empresa.' : 'o bem-estar começa no movimento.'}</p>
          </div>
          <nav className="site-footer__nav" aria-label="Rodapé">
            <div className="site-footer__col">
              <strong>{saude ? 'movly. saúde' : 'Movly'}</strong>
              <Link to={home + "#como-funciona"}>Como funciona</Link>
              <Link to={home + "#duvidas"}>Dúvidas</Link>
              <Link to={home + "#contato"}>Contato</Link>
            </div>
            <div className="site-footer__col">
              <strong>Para você</strong>
              {saude ? (
                <>
                  <Link to="/saude?para=empresas">Empresas</Link>
                  <Link to="/saude">Colaboradores</Link>
                  <Link to="/saude?para=profissionais">Profissionais e clínicas</Link>
                </>
              ) : (
                <>
                  <Link to="/#empresas">Empresas</Link>
                  <Link to="/#colaboradores">Colaboradores</Link>
                  <Link to="/#academias">Academias</Link>
                </>
              )}
            </div>
            <div className="site-footer__col">
              <strong>Acesso</strong>
              <a href={corporateLoginUrl}>Portal da empresa</a>
              {saude ? <a href={saudePortalUrl}>Portal movly. saúde</a> : <a href={partnerLoginUrl}>Portal da academia</a>}
              <a href="https://instagram.com/sejamovly">@sejamovly</a>
            </div>
          </nav>
        </div>
        <div className="site-footer__legal">
          <span>© 2026 Movly{saude ? '' : ' · by ACAF Brasil'}. Movly é uma marca de A L M LTDA · CNPJ 68.679.868/0001-01</span>
          <span className="site-footer__legal-links">
            <Link to={"/termos-de-uso" + legalQuery}>Termos de uso</Link>
            <Link to={"/politica-de-privacidade" + legalQuery}>Privacidade</Link>
            <Link to={"/bye-bye" + legalQuery}>Excluir conta</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
