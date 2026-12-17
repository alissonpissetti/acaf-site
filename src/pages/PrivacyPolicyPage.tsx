import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LegalDocument } from '../components/LegalDocument';
import {
  PRIVACY_POLICY_INTRO,
  PRIVACY_POLICY_SECTIONS,
  PRIVACY_POLICY_TITLE,
} from '../content/privacyPolicy';
import { LegalLayout } from '../layouts/LegalLayout';

export function PrivacyPolicyPage() {
  const [params] = useSearchParams();
  const saude = params.get('de') === 'saude';
  useEffect(() => {
    document.title = 'Política de privacidade · Movly';
  }, []);
  // Aberto a partir da saúde: sem menção à parceria com a ACAF Brasil.
  const sections = saude
    ? PRIVACY_POLICY_SECTIONS.map((s) => ({
        ...s,
        paragraphs: s.paragraphs.map((p) => p.replace(', operada em parceria com a ACAF Brasil no ecossistema de academias', '')),
        list: s.list?.filter((item) => !item.startsWith('ACAF Brasil')),
        links: s.links?.map((link) => ({ ...link, to: link.to + '?de=saude' })),
      }))
    : PRIVACY_POLICY_SECTIONS;

  return (
    <LegalLayout>
      <LegalDocument
        title={PRIVACY_POLICY_TITLE}
        intro={PRIVACY_POLICY_INTRO}
        sections={sections}
      />
    </LegalLayout>
  );
}
