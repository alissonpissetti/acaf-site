import { type FormEvent, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowRightIcon, CheckIcon } from '../components/icons';
import { corporateLoginUrl, corporateSignupUrl, saudePortalUrl } from '../config/links';
import { AreaSwitch } from './AreaSwitch';
import { SaudeLogo } from './SaudeLogo';
import './saude.css';
import { StoreBadges } from '../components/StoreBadges';
import { CompactChipStrip } from '../components/CompactChipStrip';
import { fetchApi } from '../api/http';
import { formatPhoneInput, isValidBrazilMobilePhone, normalizePhone } from '../utils/phoneInput';

export type SaudeAudience = 'colaboradores' | 'empresas' | 'profissionais';
const AUDIENCES: SaudeAudience[] = ['colaboradores', 'empresas', 'profissionais'];
const LABELS: Record<SaudeAudience, string> = {
  colaboradores: 'Colaboradores',
  empresas: 'Empresas',
  profissionais: 'Profissionais e clínicas',
};

const SAUDE_TITLE = 'Movly Saúde · Consultas para empresas e colaboradores';


const NAV: Record<SaudeAudience, { href: string; label: string }[]> = {
  colaboradores: [
    { href: '#como-funciona', label: 'Como funciona' },
    { href: '#colaboradores', label: 'Para você' },
    { href: '#duvidas', label: 'Dúvidas' },
  ],
  empresas: [
    { href: '#como-funciona', label: 'Como funciona' },
    { href: '#empresas', label: 'Para empresas' },
    { href: '#duvidas', label: 'Dúvidas' },
  ],
  profissionais: [
    { href: '#profissionais', label: 'Para profissionais' },
    { href: '#modelo', label: 'O modelo' },
    { href: '#duvidas', label: 'Dúvidas' },
  ],
};

type Hero = { pill: string; title: string; text: string; primary: string; secondary: string; note: string };
const HERO: Record<SaudeAudience, Hero> = {
  colaboradores: {
    pill: 'Para colaboradores',
    title: 'cuidado de verdade, pelo benefício da sua empresa',
    text: 'No mesmo app da Movly, toque em Saúde: busque profissional, clínica ou especialidade, escolha o dia e o horário e agende sua consulta.',
    primary: 'Ver como agendar',
    secondary: 'Minha empresa ainda não oferece',
    note: 'Um app, um login, um contrato com a empresa.',
  },
  empresas: {
    pill: 'Para empresas',
    title: 'o cuidado com o time no mesmo benefício',
    text: 'Além de academias e bem-estar, seu time agenda consultas com médicos de diversas especialidades, psicólogos, nutricionistas, fisioterapeutas, dentistas e clínicas, no mesmo app e no mesmo contrato.',
    primary: 'Quero saúde na minha empresa',
    secondary: 'Ver como funciona',
    note: 'Um app, um login, um contrato com a empresa.',
  },
  profissionais: {
    pill: 'Para profissionais e clínicas',
    title: 'cuidado com método, no ritmo do seu consultório',
    text: 'Colaboradores das empresas parceiras encontram você no app, agendam e pagam o atendimento. Você confirma no portal movly. saúde e sincroniza tudo com o Google Agenda.',
    primary: 'Quero cadastrar minha clínica',
    secondary: 'Sou profissional autônomo',
    note: 'Clínicas e profissionais autônomos no mesmo portal.',
  },
};

function SaudeHeader({ audience }: { audience: SaudeAudience }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  useEffect(() => {
    document.body.classList.toggle('site-nav-open', menuOpen);
    return () => document.body.classList.remove('site-nav-open');
  }, [menuOpen]);
  const closeMenu = () => setMenuOpen(false);
  return (
    <header className="site-header-shell">
      <div className="site-container site-header__bar">
        <a href="/saude#topo" className="site-header__logo" aria-label="movly. saúde, início" onClick={closeMenu}>
          <SaudeLogo height={30} />
        </a>
        <AreaSwitch current="saude" />
        <nav className="site-header__nav site-header__nav--desktop" aria-label="Principal">
          {NAV[audience].map((i) => (
            <a key={i.href} className="site-navlink" href={i.href}>{i.label}</a>
          ))}
        </nav>
        <div className="site-header__actions site-header__actions--desktop">
          <a className="site-btn site-btn--ghost" href="#entrar">Entrar</a>
          <a className="site-btn site-btn--primary site-btn--sm" href="#contato">Fale com a gente</a>
        </div>
        <button
          type="button"
          className="site-header__menu-toggle"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className="sr-only">{menuOpen ? 'Fechar menu' : 'Abrir menu'}</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>
      <div className="area-switch-row"><AreaSwitch current="saude" /></div>

      <div id={menuId} className={`site-header__drawer${menuOpen ? ' site-header__drawer--open' : ''}`}>
        <nav className="site-header__nav site-header__nav--drawer" aria-label="Menu mobile">
          {NAV[audience].map((i) => (
            <a key={i.href} className="site-navlink site-navlink--drawer" href={i.href} onClick={closeMenu}>{i.label}</a>
          ))}
        </nav>
        <div className="site-header__drawer-actions">
          <a className="site-btn site-btn--ghost site-btn--block" href="#entrar" onClick={closeMenu}>Entrar</a>
          <a className="site-btn site-btn--primary site-btn--block" href="#contato" onClick={closeMenu}>Fale com a gente</a>
        </div>
      </div>
      {menuOpen
        ? createPortal(
            /* No body: o backdrop-filter do header vira bloco de contenção para position:fixed,
               então dentro do header o backdrop cobriria só o header (e ficava sobre o drawer). */
            <button type="button" className="site-header__backdrop" aria-label="Fechar menu" onClick={closeMenu} />,
            document.body,
          )
        : null}
    </header>
  );
}

function Check({ color = '#0E2A66' }: { color?: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3">
      <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SaudePhoneMock() {
  const rows = [
    { label: 'Psicologia', note: 'consulta · por atendimento', bg: 'linear-gradient(160deg,#89B4E0,#2350C8)' },
    { label: 'Nutrição', note: 'consulta · por atendimento', bg: '#3CC6A8' },
    { label: 'Fisioterapia', note: 'consulta · por atendimento', bg: '#2350C8' },
  ];
  return (
    <div className="site-phone-wrap">
      <div className="site-phone-stage">
        <div className="site-phone-stage__ring" aria-hidden />
        <div className="site-phone" role="img" aria-label="Tela do app Movly na área Saúde com consulta agendada">
          <div className="site-phone__screen">
            <div className="site-phone__top">
              <SaudeLogo height={20} tone="dark" />
              <span className="saude-phone-search">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" strokeLinecap="round" /></svg>
                Buscar profissional, clínica ou especialidade
              </span>
            </div>
            <div className="site-phone__checkin">
              <span className="site-phone__check-icon"><Check /></span>
              <span>
                <strong style={{ display: 'block', fontSize: 14 }}>Consulta agendada</strong>
                <span style={{ fontSize: 12, color: 'var(--movly-muted)' }}>qui · 14:00 · Psicologia</span>
              </span>
            </div>
            <div className="site-phone__list">
              <span className="site-phone__list-title">Profissionais perto de você</span>
              {rows.map((row) => (
                <div key={row.label} className="site-phone__row">
                  <span className="site-phone__row-icon" style={{ background: row.bg, borderRadius: '50%' }} />
                  <span>
                    <strong style={{ display: 'block', fontSize: 13 }}>{row.label}</strong>
                    <span style={{ fontSize: 11, color: 'var(--movly-muted)' }}>{row.note}</span>
                  </span>
                </div>
              ))}
            </div>
            <div className="site-phone__cta">agendar consulta</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SaudeRepasseCard() {
  return (
    <div
      className="site-hero-stat-card"
      role="img"
      aria-label="Repasse médio de cerca de setenta e cinco por cento para a clínica ou profissional"
    >
      <div className="site-hero-stat-card__top">
        <span className="site-hero-stat-card__chip">Repasse para saúde</span>
        <span className="site-hero-stat-card__meta">por consulta confirmada</span>
      </div>

      <div className="site-hero-stat-card__highlight">
        <span className="site-hero-stat-card__label">Repasse médio</span>
        <strong className="site-hero-stat-card__value">~75%</strong>
        <p className="site-hero-stat-card__lead">
          do valor da consulta fica com a clínica ou o profissional, com repasse via Pix no portal.
        </p>
      </div>

      <div className="site-hero-stat-card__stats">
        <div className="site-hero-stat-card__stat">
          <span className="site-hero-stat-card__stat-label">Confirmação</span>
          <strong>QR no portal</strong>
        </div>
        <div className="site-hero-stat-card__stat site-hero-stat-card__stat--accent">
          <span className="site-hero-stat-card__stat-label">Google Agenda</span>
          <strong>Integração total</strong>
        </div>
      </div>
    </div>
  );
}

function SaudePortalMock() {
  return (
    <div className="site-portal-mock site-partner-portal" role="img" aria-label="Portal movly. saúde com atendimentos do dia">
      <div className="site-portal-mock__side">
        <SaudeLogo height={20} tone="dark" />
        <span className="site-portal-mock__bar" style={{ width: 92 }} />
        <span className="site-portal-mock__bar site-portal-mock__bar--dim" style={{ width: 76 }} />
        <span className="site-portal-mock__bar site-portal-mock__bar--dim" style={{ width: 84 }} />
      </div>
      <div className="site-portal-mock__main">
        <div className="site-portal-mock__stats">
          <div className="site-portal-mock__stat">
            <span style={{ fontSize: 12, color: 'var(--movly-muted)', fontWeight: 600 }}>Agenda</span>
            <strong style={{ fontSize: 20 }}>no app</strong>
          </div>
          <div className="site-portal-mock__stat site-portal-mock__stat--lime">
            <span>Confirmação</span>
            <strong style={{ fontSize: 20 }}>por QR</strong>
          </div>
        </div>
        <span className="site-h3" style={{ fontSize: 18 }}>consultas de hoje</span>
        <ul className="site-partner-portal__feed" aria-hidden>
          <li><span className="site-partner-portal__dot" /><span><strong>Mariana L.</strong><span>09:00 · atendimento confirmado</span></span></li>
          <li><span className="site-partner-portal__dot" /><span><strong>Paulo R.</strong><span>11:30 · atendimento confirmado</span></span></li>
          <li><span className="site-partner-portal__dot site-partner-portal__dot--dim" /><span><strong>Carla M.</strong><span>14:00 · aguardando confirmação</span></span></li>
        </ul>
        <span className="site-btn site-btn--primary" style={{ alignSelf: 'flex-start', fontSize: 13, padding: '12px 18px' }}>
          confirmar atendimento
        </span>
      </div>
    </div>
  );
}

function SaudeHero({ audience, setAudience }: { audience: SaudeAudience; setAudience: (a: SaudeAudience) => void }) {
  const c = HERO[audience];
  // Na aba de profissionais não existe a seção "como funciona": o CTA leva à seção de profissionais e clínicas.
  const primaryHref = audience === 'profissionais' ? '#profissionais' : '#como-funciona';
  return (
    <section id="topo" className="site-hero">
      <div className="site-hero__shell movly-grain">
        <div className="site-hero__ring--sky" aria-hidden />
        <div className="site-hero__ring--lime" aria-hidden />
        <div className="site-hero__grid">
          <div className="site-hero__copy">
            <div className="site-audience-tabs" role="tablist" aria-label="Escolha quem está visitando o site">
                  {AUDIENCES.map((id) => (
                    <button key={id} type="button" role="tab" aria-selected={audience === id} className="site-audience-tabs__btn" onClick={() => setAudience(id)}>
                      {id === 'profissionais' ? (
                        <>Profissionais<span className="saude-tab-extra"> e clínicas</span></>
                      ) : (
                        LABELS[id]
                      )}
                    </button>
                  ))}
            </div>
            <span className="site-hero__pill">{c.pill}</span>
            <h1 className="site-h1 site-hero__title">{c.title}<span className="saude-dot">.</span></h1>
            <p className="site-hero__text">{c.text}</p>
            <div className="site-hero__cta">
              <a className="site-btn site-btn--lime" href={primaryHref}>{c.primary}<ArrowRightIcon /></a>
              <a className="site-btn site-btn--outline-white" href="#contato">{c.secondary}</a>
            </div>
            <StoreBadges />
            <p className="site-hero__acaf">{c.note}</p>
          </div>
          {audience === 'profissionais' ? <div className="site-hero-repasse"><SaudeRepasseCard /></div> : <SaudePhoneMock />}
        </div>
      </div>
    </section>
  );
}

const SAUDE_SPECIALTIES = [
  'clínico geral',
  'psicologia',
  'nutrição',
  'fisioterapia',
  'odontologia',
  'dermatologia',
  'cardiologia',
  'ortopedia',
  'ginecologia',
  'pediatria',
  'oftalmologia',
  'psiquiatria',
  'endocrinologia',
  'fonoaudiologia',
  'terapia ocupacional',
  'quiropraxia',
  'acupuntura',
  'enfermagem',
  'clínicas e exames',
] as const;

function Specialties() {
  return (
    <CompactChipStrip
      ariaLabel="Especialidades"
      lead="Encontre:"
      items={SAUDE_SPECIALTIES}
      initialCount={8}
      moreLabel={(n) => `+${n} especialidades`}
      accentLabel="perto de você"
    />
  );
}

function HowItWorks() {
  const steps = [
    { n: '1', tone: 'purple', title: 'Sua empresa entra na Movly', text: 'Um app, um login, um contrato com a empresa. Você ativa com o código da sua empresa.' },
    { n: '2', tone: 'gradient', title: 'Você toca em Saúde e agenda', text: 'Busque profissional, clínica ou especialidade, escolha o dia e o horário e pague o atendimento no app.' },
    { n: '3', tone: 'lime', title: 'Check-in na consulta', text: 'Na hora, mostre o QR ao profissional. A clínica confirma o atendimento e a consulta fica no seu histórico.' },
  ];
  return (
    <section id="como-funciona" className="site-container site-container--pad">
      <div className="site-section-head">
        <span className="site-eyebrow">Como funciona</span>
        <h2 className="site-h2">consulta marcada em 3 passos.</h2>
        <p className="site-lead">Sua empresa oferece, você escolhe o profissional e agenda pelo app. Sem mensalidade na clínica.</p>
      </div>
      <div className="site-steps">
        {steps.map((s) => (
          <div key={s.n} className={'site-step site-step--' + s.tone}>
            <span className="site-step__num">{s.n}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Employees() {
  const cards = [
    ['Profissionais perto de você', 'Médicos de diversas especialidades, psicólogos, nutricionistas, fisioterapeutas, dentistas, fonoaudiólogos e clínicas com horários no app.'],
    ['Agenda na palma da mão', 'Escolha o dia e o horário que cabem na sua rotina e receba a confirmação na hora.'],
    ['Sem plano mensal', 'Na saúde você paga só pelo atendimento de cada consulta, sem mensalidade na clínica.'],
    ['Tudo no seu histórico', 'Consultas agendadas, check-ins e cancelamentos ficam no app. Precisa desmarcar? Cancele dentro do prazo.'],
  ];
  return (
    <section id="colaboradores" className="site-employees">
      <div className="site-employees__shell">
        <div className="site-employees__ring" aria-hidden />
        <div className="site-employees__inner">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 760 }}>
            <span className="site-eyebrow site-eyebrow--deep">Para colaboradores</span>
            <h2 className="site-h2 site-employees__title">consulta marcada. o resto, a gente simplifica.</h2>
            <p className="site-lead" style={{ color: 'var(--movly-body)' }}>
              No app, o colaborador toca em Saúde e tudo vira azul: busca, profissionais, agenda e histórico. Nada de
              wellness misturado.
            </p>
          </div>
          <div className="site-card-grid">
            {cards.map(([t, x]) => (
              <div key={t} className="site-card"><h3>{t}</h3><p>{x}</p></div>
            ))}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
            <a className="site-btn site-btn--primary" href="#contato">Indicar a Movly para o meu RH</a>
            <span style={{ color: 'var(--movly-purple-deep)', fontWeight: 600 }}>Sua empresa ainda não tem? Manda pra quem decide.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Companies() {
  return (
    <section id="empresas" className="site-container site-container--pad-lg">
      <div className="site-split">
        <div className="site-split__copy">
          <span className="site-eyebrow">Para empresas</span>
          <h2 className="site-h2">saúde e bem-estar, um benefício só.</h2>
          <p className="site-lead">
            A movly. saúde entra no mesmo app, no mesmo login e no mesmo contrato que sua empresa já tem com a Movly.
            O colaborador escolhe o profissional; o RH acompanha tudo no portal da empresa.
          </p>
          <ul className="site-check-list">
            {([
              ['Um contrato só.', 'Academias, bem-estar e saúde no mesmo benefício.'],
              ['Um app, um login.', 'O colaborador toca em Saúde e agenda; a cor diz em que área ele está.'],
              ['Rede de cuidado.', 'Médicos, psicólogos, nutricionistas, fisioterapeutas, dentistas, clínicas e diversas especialidades.'],
              ['Sem mensalidade na clínica.', 'Cada consulta é um atendimento pago avulso no app.'],
              ['Quem paga a consulta:', 'o colaborador paga o atendimento no app, por Pix ou cartão. A empresa libera o acesso pelo benefício.'],
            ] as [string, string][]).map(([s, rest]) => (
              <li key={s}>
                <span className="site-check"><CheckIcon /></span>
                <span><strong>{s}</strong> {rest}</span>
              </li>
            ))}
          </ul>
          <div className="site-check-list__actions">
            <a className="site-btn site-btn--primary" href="#contato">Quero saúde na minha empresa</a>
            <a className="site-btn site-btn--outline-purple" href={corporateSignupUrl}>Cadastrar empresa</a>
          </div>
        </div>
        <div className="site-split__visual"><SaudePhoneMock /></div>
      </div>
    </section>
  );
}

function Professionals() {
  const features = [
    ['Pacientes pelo benefício', 'Colaboradores das empresas parceiras encontram você na busca por profissional, clínica ou especialidade.'],
    ['Integração total com o Google Agenda', 'Sincronize sua agenda em tempo real com o Google Agenda para dividir horários com outros sistemas ou com seus compromissos gerais, sem conflito.'],
    ['Atendimento confirmado', 'O colaborador mostra o QR e a clínica confirma no portal, em tempo real. Sem papelada.'],
    ['Atendimentos e repasse', null],
  ] as const;
  return (
    <section id="profissionais" className="site-container site-container--pad-lg">
      <div className="site-split">
        <div className="site-split__visual"><SaudePortalMock /></div>
        <div className="site-split__copy">
          <span className="site-eyebrow">Para profissionais e clínicas</span>
          <h2 className="site-h2">seu consultório no benefício das empresas.</h2>
          <p className="site-lead">
            Clínicas cadastram a equipe e convidam profissionais. Profissionais autônomos podem aparecer sozinhos na
            busca geral da movly. saúde.
          </p>
          <div className="site-feature-grid">
            {features.map(([t, x]) => (
              <div key={t} className="site-feature">
                <strong>{t}</strong>
                <span>{x ?? 'Atendimentos registrados no portal, com repasse via Pix. Em média, ~75% do valor do atendimento fica com a clínica ou o profissional.'}</span>
              </div>
            ))}
          </div>
          <div className="site-check-list__actions">
            <a className="site-btn site-btn--primary" href="#contato">Quero cadastrar minha clínica</a>
            <a className="site-btn site-btn--outline-purple" href="#contato">Sou profissional autônomo</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Why() {
  const cards = [
    { tag: 'uma marca, duas áreas', tone: 'glass', title: 'Mesmo app, outra cor', text: 'Um app, um login, um contrato com a empresa. A cor diz em que área o colaborador está.' },
    { tag: 'sem mensalidade', tone: 'glass', title: 'Paga por atendimento', text: 'Na saúde não há plano mensal na clínica: você paga somente por cada atendimento agendado no app.' },
    { tag: 'atendimento confirmado', tone: 'lime', title: 'QR na hora da consulta', text: 'O colaborador mostra o QR e a clínica confirma no portal. Consulta registrada, sem papelada.' },
    { tag: 'agenda integrada', tone: 'glass', title: 'Integração total com Google Agenda', text: 'Publique horários e valores no portal e sincronize tudo com o Google Agenda para dividir a agenda com outros sistemas e compromissos gerais.' },
  ];
  return (
    <section id="modelo" className="site-why">
      <div className="site-why__ring" aria-hidden />
      <div className="site-container">
        <h2 className="site-h2 site-why__title">por que a movly. saúde é diferente.</h2>
        <div className="site-why-grid">
          {cards.map((c) => (
            <div key={c.title} className={'site-why-card site-why-card--' + c.tone}>
              <span className="site-why-card__tag">{c.tag}</span>
              <h3>{c.title}</h3>
              <p style={{ margin: 0 }}>{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const FAQ: Record<SaudeAudience, [string, string][]> = {
  colaboradores: [
    ['O que é a movly. saúde?', 'É a área de saúde da Movly: consultas com profissionais e clínicas pelo benefício da sua empresa.'],
    ['Preciso baixar outro app?', 'Não. É o mesmo app da Movly: toque em Saúde na barra inferior.'],
    ['Quanto custa uma consulta?', 'Cada clínica publica o valor do atendimento no app, antes de você agendar.'],
    ['Tem mensalidade?', 'Não. Na saúde você paga só por cada atendimento.'],
    ['Como faço o check-in na consulta?', 'No horário, abra a consulta no app e mostre o QR ao profissional. A clínica confirma o atendimento.'],
    ['Minha empresa não tem. E agora?', 'Manda a Movly para quem decide no RH pelo formulário de contato.'],
  ],
  empresas: [
    ['Preciso de um contrato novo?', 'Não. Bem-estar e saúde ficam no mesmo contrato com a Movly.'],
    ['Como a empresa participa do custo?', 'A empresa oferece o acesso pelo benefício. O atendimento em si é pago pelo colaborador, no valor que a clínica ou o profissional publica no app.'],
    ['Quais especialidades estão na rede?', 'Clínica geral, psicologia, nutrição, fisioterapia, odontologia, dermatologia, cardiologia, ortopedia, ginecologia, pediatria, oftalmologia, psiquiatria, endocrinologia, fonoaudiologia, quiropraxia, acupuntura e diversas outras especialidades cadastradas no portal movly. saúde.'],
    ['Como cadastro meus colaboradores?', 'Pelo portal da empresa, como já é hoje. Cada pessoa ativa o acesso no app.'],
  ],
  profissionais: [
    ['Quem pode se cadastrar?', 'Clínicas e profissionais de saúde autônomos.'],
    ['Como recebo pelos atendimentos?', 'Todos os atendimentos aparecem no portal, com repasse via Pix.'],
    ['Como confirmo um atendimento?', 'Leia o código do colaborador no portal movly. saúde, em Atendimento.'],
    ['Preciso ter plano mensal para os pacientes?', 'Não. Na saúde o pagamento é por atendimento avulso, sem plano mensal na unidade.'],
    ['Consigo usar minha agenda com outros sistemas?', 'Sim. O sistema tem integração total com o Google Agenda, permitindo dividir sua agenda com outros sistemas ou diretamente com compromissos gerais cadastrados lá, sem risco de choque de horários.'],
  ],
};

function Faq({ audience }: { audience: SaudeAudience }) {
  const [tab, setTab] = useState<SaudeAudience>(audience);
  useEffect(() => setTab(audience), [audience]);
  return (
    <section id="duvidas" className="site-container site-container--pad-lg site-faq">
      <div className="site-section-head site-section-head--compact">
        <span className="site-eyebrow">Dúvidas</span>
        <h2 className="site-h2">perguntas que todo mundo faz.</h2>
      </div>
      <div className="site-faq-tabs" role="group" aria-label="Escolha o público">
        {AUDIENCES.map((id) => (
          <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)}>
            {id === 'profissionais' ? (
              <>Profissionais<span className="saude-tab-extra"> e clínicas</span></>
            ) : (
              LABELS[id]
            )}
          </button>
        ))}
      </div>
      <div className="site-faq-list">
        {FAQ[tab].map(([q, a]) => (
          <details key={q}>
            <summary>{q}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden><path d="M12 5v14M5 12h14" strokeLinecap="round" /></svg></summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Login() {
  return (
    <section id="entrar" className="site-container" style={{ paddingBlock: '48px 72px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 28, maxWidth: 640 }}>
        <span className="site-eyebrow">Acesso</span>
        <h2 className="site-h2">entrar nos portais</h2>
        <p className="site-lead">Área restrita para empresas, clínicas e profissionais que já usam a Movly.</p>
      </div>
      <div className="site-login-grid">
        <div className="site-login-card">
          <h3 className="site-h3" style={{ fontSize: 20 }}>Portal da empresa</h3>
          <p>Convites, colaboradores e faturas para o RH.</p>
          <a className="site-btn site-btn--primary" href={corporateLoginUrl}>Entrar</a>
          <a className="site-navlink" href={corporateSignupUrl}>Cadastrar empresa →</a>
        </div>
        <div className="site-login-card">
          <h3 className="site-h3" style={{ fontSize: 20 }}>Portal movly. saúde</h3>
          <p>Agenda integrada ao Google, atendimentos, profissionais e repasses da clínica.</p>
          <a className="site-btn site-btn--outline-purple" href={saudePortalUrl}>Entrar</a>
        </div>
      </div>
    </section>
  );
}

type SiteContactResponse = {
  ok: boolean;
  leadId?: string | null;
  message?: string;
};

const SAUDE_PROFILE_OPTIONS = ['Clínica ou profissional', 'RH ou gestor de uma empresa', 'Colaborador'] as const;

/** Mesmo padrão do formulário de contato do bem-estar (ContactSection). */
function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [phone, setPhone] = useState('');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const digits = normalizePhone(phone);
    if (digits.length > 0 && !isValidBrazilMobilePhone(phone)) {
      setError('Se informar WhatsApp, use o formato (11) 99999-9999.');
      return;
    }

    setLoading(true);

    const form = formRef.current ?? event.currentTarget;
    const data = new FormData(form);
    const profile = String(data.get('perfil') ?? '');
    const name = String(data.get('nome') ?? '');
    const email = String(data.get('email') ?? '');
    const organization = String(data.get('empresa') ?? '');

    const headers: Record<string, string> = {};
    const leadSecret = import.meta.env.VITE_SITE_LEAD_SECRET?.trim();
    if (leadSecret) {
      headers['x-site-lead-secret'] = leadSecret;
    }

    try {
      const response = await fetchApi<SiteContactResponse>('/api/public/site/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...headers,
        },
        body: JSON.stringify({
          profile,
          name,
          email,
          organization: organization || undefined,
          phone: digits || undefined,
          botField: String(data.get('botField') ?? ''),
        }),
      });
      if (!response.leadId) {
        throw new Error('Não foi possível registrar seu contato. Tente novamente.');
      }
      setPhone('');
      form.reset();
      setSent(true);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Não foi possível enviar. Tente de novo.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contato" className="site-contact">
      <div className="site-contact__shell movly-grain">
        <div className="site-contact__ring" aria-hidden />
        <div className="site-contact__grid">
          <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h2 className="site-h2" style={{ fontSize: 'clamp(34px,4.4vw,60px)' }}>bora conversar?</h2>
            <p className="site-lead" style={{ maxWidth: 460 }}>
              Conta um pouco sobre você e a gente volta com o próximo passo. Vale para empresas, colaboradores,
              clínicas e profissionais de saúde.
            </p>
          </div>
          <form ref={formRef} className="site-contact__form" aria-label="Fale com a movly. saúde" onSubmit={onSubmit}>
            <div className="site-field site-field--hp" aria-hidden>
              <label htmlFor="s-hp">Deixe em branco</label>
              <input id="s-hp" name="botField" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
            </div>
            <div className="site-field">
              <label htmlFor="s-perfil">Eu sou</label>
              <select id="s-perfil" name="perfil" defaultValue={SAUDE_PROFILE_OPTIONS[0]} required disabled={sent}>
                {SAUDE_PROFILE_OPTIONS.map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>
            </div>
            <div className="site-field-row">
              <div className="site-field"><label htmlFor="s-nome">Nome</label><input id="s-nome" name="nome" type="text" autoComplete="name" required disabled={sent} /></div>
              <div className="site-field"><label htmlFor="s-email">E-mail</label><input id="s-email" name="email" type="email" autoComplete="email" required disabled={sent} /></div>
            </div>
            <div className="site-field-row">
              <div className="site-field"><label htmlFor="s-emp">Empresa ou clínica</label><input id="s-emp" name="empresa" type="text" autoComplete="organization" disabled={sent} /></div>
              <div className="site-field">
                <label htmlFor="s-tel">WhatsApp (opcional)</label>
                <input
                  id="s-tel"
                  name="tel"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  placeholder="(11) 99999-9999"
                  value={phone}
                  onChange={(event) => setPhone(formatPhoneInput(event.target.value))}
                  disabled={sent}
                />
              </div>
            </div>
            <button type="submit" className="site-btn site-btn--primary" style={{ marginTop: 6, border: 0 }} disabled={loading || sent}>
              {loading ? 'Enviando…' : sent ? 'Mensagem enviada' : 'Quero conversar'}
            </button>
            {sent ? (
              <p style={{ margin: 0, fontSize: 14, color: 'var(--movly-body)' }}>
                Recebemos seu contato. A equipe comercial retorna em breve.
              </p>
            ) : null}
            {error && !sent ? (
              <p role="alert" style={{ margin: 0, fontSize: 14, color: 'var(--movly-coral, #c44)' }}>
                {error}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer({ audience }: { audience: SaudeAudience }) {
  // Na aba de profissionais a seção equivalente é "profissionais"; nas demais, "como funciona".
  const howHref = audience === 'profissionais' ? '#profissionais' : '#como-funciona';
  return (
    <footer className="site-footer movly-grain">
      <div className="site-footer__grid">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <SaudeLogo height={44} tone="dark" />
            <p>cuidado de verdade, pelo benefício da sua empresa.</p>
            <a href="/" style={{ color: '#fff', fontWeight: 600, fontSize: 14 }}>Também na Movly: academias e bem-estar →</a>
          </div>
          <nav className="site-footer__nav" aria-label="Rodapé">
            <div className="site-footer__col">
              <strong>movly. saúde</strong>
              <a href={howHref}>Como funciona</a>
              <a href="#duvidas">Dúvidas</a>
              <a href="#contato">Contato</a>
            </div>
            <div className="site-footer__col">
              <strong>Para você</strong>
              <a href="?para=empresas">Empresas</a>
              <a href="/saude">Colaboradores</a>
              <a href="?para=profissionais">Profissionais e clínicas</a>
            </div>
            <div className="site-footer__col">
              <strong>Acesso</strong>
              <a href={corporateLoginUrl}>Portal da empresa</a>
              <a href={saudePortalUrl}>Portal movly. saúde</a>
              <a href="https://instagram.com/sejamovly">@sejamovly</a>
            </div>
          </nav>
        </div>
        <div className="site-footer__legal">
          <span>© 2026 Movly. Movly é uma marca de A L M LTDA · CNPJ 68.679.868/0001-01</span>
          <span className="site-footer__legal-links">
            <Link to="/termos-de-uso?de=saude">Termos de uso</Link>
            <Link to="/politica-de-privacidade?de=saude">Privacidade</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}

export function SaudeHomePage() {
  const [params, setParams] = useSearchParams();
  const p = params.get('para');
  const audience: SaudeAudience = p === 'empresas' || p === 'profissionais' ? p : 'colaboradores';
  const setAudience = (a: SaudeAudience) => setParams(a === 'colaboradores' ? {} : { para: a }, { replace: true });
  const col = audience === 'colaboradores';
  const emp = audience === 'empresas';
  const pro = audience === 'profissionais';
  useEffect(() => {
    const previous = document.title;
    document.title = SAUDE_TITLE;
    return () => {
      document.title = previous;
    };
  }, []);
  return (
    <div className="site-page" data-area="saude" data-audience={audience}>
      <SaudeHeader audience={audience} />
      <main className="site-main">
        <SaudeHero audience={audience} setAudience={setAudience} />
        {col ? <Specialties /> : null}
        {col || emp ? <HowItWorks /> : null}
        {emp ? <Companies /> : null}
        {col ? <Employees /> : null}
        {pro ? <Professionals /> : null}
        {pro || emp ? <Why /> : null}
        <Faq audience={audience} />
        <Login />
        <Contact />
      </main>
      <Footer audience={audience} />
    </div>
  );
}
