import { type FormEvent, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { fetchApi } from '../api/http';
import { MOVLY_LEGAL } from '../content/legalMeta';
import { LegalLayout } from '../layouts/LegalLayout';
import { formatPhoneInput, isValidBrazilMobilePhone, normalizePhone } from '../utils/phoneInput';
import '../styles/account-deletion.css';

const L = MOVLY_LEGAL;
const PAGE_TITLE = 'Excluir conta · Movly';
const DELETION_PROFILE = 'Exclusão de conta (app Movly)';
const MAILTO_HREF = `mailto:${L.contactEmail}?subject=Exclus%C3%A3o%20de%20conta%20Movly`;

const DELETED_NOW = [
  'Nome',
  'E-mail',
  'CPF',
  'Telefone / WhatsApp',
  'Senha',
  'Foto de perfil',
  'Sessões ativas e códigos de acesso (OTP)',
  'Notificações',
  'Meios de pagamento salvos (cartões e tokens)',
];

const KEPT_ANONYMIZED = [
  'Transações e pagamentos',
  'Faturas',
  'Check-ins e diárias',
  'Agendamentos de saúde',
  'Repasses a academias, clínicas e profissionais parceiros',
];

type SiteContactResponse = {
  ok: boolean;
  leadId?: string | null;
  message?: string;
};

export function AccountDeletionPage() {
  const [params] = useSearchParams();
  const legalQuery = params.get('de') === 'saude' ? '?de=saude' : '';

  useEffect(() => {
    const previous = document.title;
    document.title = PAGE_TITLE;
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <LegalLayout>
      <article className="legal-doc account-deletion">
        <header className="legal-doc__header">
          <p className="account-deletion__eyebrow">Exclusão de conta</p>
          <h1 className="legal-doc__title">Como excluir sua conta Movly</h1>
          <p className="legal-doc__intro">
            Esta página explica como solicitar a exclusão da sua conta no aplicativo <strong>{L.productName}</strong>,
            desenvolvido e operado por <strong>{L.legalName}</strong>, CNPJ {L.cnpj}, e o que acontece com seus dados.
          </p>
        </header>

        <section className="legal-doc__section" aria-labelledby="como-excluir">
          <h2 id="como-excluir" className="legal-doc__h2">
            Como solicitar a exclusão
          </h2>
          <ol className="account-deletion__steps">
            <li className="account-deletion__step">
              <span className="account-deletion__step-num" aria-hidden>
                1
              </span>
              <div>
                <h3>Pelo app (imediato)</h3>
                <p>
                  Abra o app Movly e toque em <strong>Minha conta → Excluir minha conta</strong>. Confirme com a sua
                  senha e toque em <strong>Excluir definitivamente</strong>. A exclusão e a anonimização dos seus dados
                  acontecem na hora.
                </p>
              </div>
            </li>
            <li className="account-deletion__step">
              <span className="account-deletion__step-num" aria-hidden>
                2
              </span>
              <div>
                <h3>Pela web (sem precisar instalar o app)</h3>
                <p>
                  Preencha o formulário abaixo ou envie um e-mail para{' '}
                  <a href={MAILTO_HREF}>{L.contactEmail}</a> com o assunto “Exclusão de conta Movly”, a partir do
                  e-mail cadastrado na sua conta. Vamos confirmar a titularidade e concluir a exclusão em{' '}
                  <strong>até 15 dias</strong>.
                </p>
              </div>
            </li>
          </ol>
          <DeletionRequestForm />
        </section>

        <section className="legal-doc__section" aria-labelledby="excluido">
          <h2 id="excluido" className="legal-doc__h2">
            O que é excluído ou anonimizado imediatamente
          </h2>
          <ul className="account-deletion__chips">
            {DELETED_NOW.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="legal-doc__section" aria-labelledby="mantido">
          <h2 id="mantido" className="legal-doc__h2">
            O que é mantido e por quanto tempo
          </h2>
          <p>
            Os registros abaixo são mantidos <strong>de forma anonimizada</strong> (sem nome, e-mail, CPF ou telefone)
            por <strong>até 5 anos</strong>, para cumprimento de obrigações fiscais e contábeis (art. 16 da LGPD) e para
            prevenção a fraudes e resolução de disputas. Depois desse prazo, são eliminados.
          </p>
          <ul>
            {KEPT_ANONYMIZED.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="legal-doc__section" aria-labelledby="assinaturas">
          <h2 id="assinaturas" className="legal-doc__h2">
            Assinaturas, agendamentos e diárias
          </h2>
          <p>
            Se você tiver uma <strong>assinatura recorrente ativa</strong>, a renovação é{' '}
            <strong>cancelada automaticamente</strong> no momento da exclusão. Não haverá novas cobranças.
          </p>
          <p>
            Tem consultas futuras já pagas ou diárias não utilizadas? Antes de excluir, fale com a gente em{' '}
            <a href={`mailto:${L.contactEmail}`}>{L.contactEmail}</a>.
          </p>
        </section>

        <section className="legal-doc__section" aria-labelledby="mais">
          <h2 id="mais" className="legal-doc__h2">
            Mais informações
          </h2>
          <p>
            Saiba como tratamos seus dados na nossa{' '}
            <Link to={'/politica-de-privacidade' + legalQuery}>Política de privacidade</Link>. Dúvidas sobre
            privacidade: <a href={`mailto:${L.privacyEmail}`}>{L.privacyEmail}</a>.
          </p>
          <p className="account-deletion__legal">
            {L.productName} · {L.legalName} · CNPJ {L.cnpj}
          </p>
        </section>
      </article>
    </LegalLayout>
  );
}

function DeletionRequestForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [phone, setPhone] = useState('');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const form = formRef.current ?? event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('nome') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const details = String(data.get('detalhes') ?? '').trim();
    const confirmed = data.get('titular') === 'on';

    if (!name) {
      setError('Informe seu nome.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Informe um e-mail válido (o mesmo cadastrado na sua conta).');
      return;
    }
    const digits = normalizePhone(phone);
    if (digits.length > 0 && !isValidBrazilMobilePhone(phone)) {
      setError('Se informar WhatsApp, use o formato (11) 99999-9999.');
      return;
    }
    if (!confirmed) {
      setError('Confirme que você é o titular da conta.');
      return;
    }

    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    const leadSecret = import.meta.env.VITE_SITE_LEAD_SECRET?.trim();
    if (leadSecret) headers['x-site-lead-secret'] = leadSecret;

    setLoading(true);
    try {
      const response = await fetchApi<SiteContactResponse>('/api/public/site/contact', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          profile: DELETION_PROFILE,
          name,
          email,
          organization: ('Solicitação de exclusão de conta' + (details ? ' — ' + details : '')).slice(0, 500),
          phone: digits || undefined,
          botField: String(data.get('botField') ?? ''),
        }),
      });
      if (!response.leadId) {
        throw new Error('Não foi possível registrar sua solicitação. Tente novamente ou use o e-mail.');
      }
      setPhone('');
      form.reset();
      setSent(true);
    } catch (err) {
      const message =
        err instanceof Error && err.message ? err.message : 'Não foi possível enviar. Tente de novo ou use o e-mail.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="account-deletion__form-card">
      <h3>Solicitar exclusão pela web</h3>
      {sent ? (
        <div className="account-deletion__success" role="status">
          <strong>Solicitação recebida.</strong> Vamos confirmar pelo e-mail informado e concluir a exclusão em até 15
          dias. Se preferir, acompanhe por <a href={MAILTO_HREF}>{L.contactEmail}</a>.
        </div>
      ) : (
        <form ref={formRef} className="account-deletion__form" aria-label="Solicitar exclusão de conta" onSubmit={onSubmit} noValidate>
          <div className="site-field site-field--hp" aria-hidden>
            <label htmlFor="del-hp">Deixe em branco</label>
            <input id="del-hp" name="botField" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
          </div>
          <div className="site-field-row">
            <div className="site-field">
              <label htmlFor="del-nome">Nome completo</label>
              <input id="del-nome" name="nome" type="text" autoComplete="name" required disabled={loading} />
            </div>
            <div className="site-field">
              <label htmlFor="del-email">E-mail da conta</label>
              <input id="del-email" name="email" type="email" autoComplete="email" required disabled={loading} />
            </div>
          </div>
          <div className="site-field">
            <label htmlFor="del-tel">WhatsApp (opcional)</label>
            <input
              id="del-tel"
              name="tel"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="(11) 99999-9999"
              value={phone}
              onChange={(event) => setPhone(formatPhoneInput(event.target.value))}
              disabled={loading}
            />
          </div>
          <div className="site-field">
            <label htmlFor="del-detalhes">Observações (opcional)</label>
            <textarea id="del-detalhes" name="detalhes" rows={3} maxLength={400} disabled={loading} />
          </div>
          <label className="account-deletion__check">
            <input type="checkbox" name="titular" disabled={loading} />
            <span>Sou o titular da conta e quero excluí-la definitivamente.</span>
          </label>
          <div className="account-deletion__actions">
            <button type="submit" className="site-btn site-btn--primary" style={{ border: 0 }} disabled={loading}>
              {loading ? 'Enviando…' : 'Solicitar exclusão'}
            </button>
            <a className="account-deletion__mailto" href={MAILTO_HREF}>
              ou envie um e-mail para {L.contactEmail}
            </a>
          </div>
          {error ? (
            <p role="alert" className="account-deletion__error">
              {error}
            </p>
          ) : null}
          <p className="account-deletion__hint">Prazo de atendimento: até 15 dias.</p>
        </form>
      )}
    </div>
  );
}
