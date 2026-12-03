export function SocialIcons() {
  return (
    <ul className="footer-socials" aria-label="Club social channels">
      <li>
        <svg viewBox="0 0 24 24" role="img" aria-label="Instagram" focusable="false">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.6" cy="6.5" r="1.15" fill="currentColor" stroke="none" />
        </svg>
      </li>
      <li>
        <svg viewBox="0 0 24 24" role="img" aria-label="Meetup" focusable="false">
          <path d="M2.7 17c1.3-4.1 4.1-9.5 6.6-9.5 2.1 0 1.1 5.2.1 8.4 1.8-4.5 4.4-8.5 6.5-8.5 3 0-.9 7.7 0 10.2.6 1.8 3 1.1 5.4-.5" strokeWidth="2.9" />
        </svg>
      </li>
      <li>
        <svg viewBox="0 0 24 24" role="img" aria-label="LinkedIn" focusable="false">
          <rect x="2.5" y="2.5" width="19" height="19" rx="2.7" />
          <circle cx="7" cy="7" r="1.2" fill="currentColor" stroke="none" />
          <path d="M7 11v6m5-6v6m0-3.5c0-3.4 5-3.4 5 0V17" strokeWidth="2.4" />
        </svg>
      </li>
    </ul>
  );
}
