type Area = 'bemestar' | 'saude';

/** Alternância de área no header: bem-estar (roxo/lima) ↔ saúde (azul/menta). */
export function AreaSwitch({ current, compact = false }: { current: Area; compact?: boolean }) {
  return (
    <nav className={`area-switch area-switch--${current}${compact ? ' area-switch--compact' : ''}`} aria-label="Área da Movly">
      <a href="/" className="area-switch__opt area-switch__opt--bemestar" aria-current={current === 'bemestar' ? 'page' : undefined}>
        <span className="area-switch__dot" aria-hidden />
        bem-estar
      </a>
      <a href="/saude" className="area-switch__opt area-switch__opt--saude" aria-current={current === 'saude' ? 'page' : undefined}>
        <span className="area-switch__dot" aria-hidden />
        saúde
      </a>
    </nav>
  );
}
