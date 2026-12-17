function PlayIcon() {
  return (
    <svg width="20" height="22" viewBox="0 0 24 26" aria-hidden>
      <path d="M2 1.6c-.4.3-.6.8-.6 1.5v19.8c0 .7.2 1.2.6 1.5l11.2-11.4L2 1.6z" fill="#3bccff" />
      <path d="M16.9 9.3 4.3.9C3.6.5 3 .5 2.5 1l10.7 10.6 3.7-2.3z" fill="#00e676" />
      <path d="M16.9 16.7 13.2 14 2.5 25c.5.5 1.1.5 1.8.1l12.6-8.4z" fill="#ff3a44" />
      <path d="M21.4 11.6l-4.5-2.3-3.9 3.7 3.9 3.7 4.5-2.3c1.3-.8 1.3-2 0-2.8z" fill="#ffce00" />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg width="18" height="22" viewBox="0 0 17 21" aria-hidden>
      <path
        fill="currentColor"
        d="M14.1 11.2c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.8-.8-3-.8C4.6 6 3 7 2.2 8.4c-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3.1 2.4 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.5-1-2.5-3.9zM11.8 4.2c.7-.8 1.1-1.9 1-3-.9 0-2.1.6-2.8 1.4-.6.7-1.2 1.9-1 3 .9.1 2-.5 2.8-1.4z"
      />
    </svg>
  );
}

/** Lojas ainda não publicadas: os dois selos aparecem como "em breve", sem link. */
export function StoreBadges() {
  return (
    <div className="store-badges" aria-label="Aplicativo Movly nas lojas, em breve">
      <span className="store-badge" aria-disabled="true">
        <PlayIcon />
        <span className="store-badge__text">
          <small>Em breve no</small>
          <strong>Google Play</strong>
        </span>
      </span>
      <span className="store-badge" aria-disabled="true">
        <AppleIcon />
        <span className="store-badge__text">
          <small>Em breve na</small>
          <strong>App Store</strong>
        </span>
      </span>
    </div>
  );
}
