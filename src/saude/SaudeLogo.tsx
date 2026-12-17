import { MOVLY_GLYPHS, MOVLY_VIEWBOX } from '../components/movlyGlyphs';

type Tone = 'light' | 'dark';

/**
 * Lockup "movly. saúde" — SEM a assinatura "by ACAF" (regra de marca da área de saúde).
 * light: wordmark tinta + ponto menta + "saúde" azul (fundos claros)
 * dark:  wordmark branco + ponto menta + "saúde" céu (fundos azul / azul noite)
 */
export function SaudeLogo({ height = 30, tone = 'light' }: { height?: number; tone?: Tone }) {
  const word = tone === 'light' ? '#0F1E3D' : '#FFFFFF';
  const desc = tone === 'light' ? '#2350C8' : '#89B4E0';
  const w = Math.round((height * 127.02) / 36.45);
  const fs = Math.round(height * 0.58);
  const dot = MOVLY_GLYPHS[MOVLY_GLYPHS.length - 1];
  return (
    <span className="saude-logo" role="img" aria-label="movly. saúde" style={{ height }}>
      <svg width={w} height={height} viewBox={MOVLY_VIEWBOX} aria-hidden>
        <g fill={word}>
          {MOVLY_GLYPHS.slice(0, -1).map((g) => (
            <path key={g.x} transform={`translate(${g.x} 0)`} d={g.d} />
          ))}
        </g>
        <path transform={`translate(${dot.x} 0)`} d={dot.d} fill="#3CC6A8" />
      </svg>
      <span
        className="saude-logo__desc"
        style={{ color: desc, fontSize: fs, marginTop: Math.round(height * 0.727 - fs * 0.78), marginLeft: Math.round(height * 0.16) }}
      >
        saúde
      </span>
    </span>
  );
}
