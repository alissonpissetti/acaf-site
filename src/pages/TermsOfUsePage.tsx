import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LegalDocument } from '../components/LegalDocument';
import { TERMS_OF_USE_INTRO, TERMS_OF_USE_SECTIONS, TERMS_OF_USE_TITLE } from '../content/termsOfUse';
import { LegalLayout } from '../layouts/LegalLayout';

export function TermsOfUsePage() {
  const [params] = useSearchParams();
  const saude = params.get('de') === 'saude';
  useEffect(() => {
    document.title = 'Termos de uso · Movly';
  }, []);
  // Aberto a partir da saúde: sem a assinatura "by ACAF" (regra de marca da área de saúde).
  const intro = saude
    ? TERMS_OF_USE_INTRO.map((p) => p.replace(' · by ACAF Brasil', ''))
    : TERMS_OF_USE_INTRO;

  return (
    <LegalLayout>
      <LegalDocument title={TERMS_OF_USE_TITLE} intro={intro} sections={TERMS_OF_USE_SECTIONS} />
    </LegalLayout>
  );
}
