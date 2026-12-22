export function PageBackground({ shared = false }) {
  return (
    <div className={shared ? "page-backdrop page-backdrop--shared" : "page-backdrop"} aria-hidden="true">
      <span className="page-outline">AWS</span>
      <span className="page-dots" />
      <svg className="page-cloud" viewBox="0 0 140 84" fill="none" stroke="currentColor" strokeWidth="2" focusable="false">
        <path d="M139 77H29a24 24 0 1 1 11-45A32 32 0 0 1 101 23a27 27 0 0 1 38 22" />
      </svg>
    </div>
  );
}
