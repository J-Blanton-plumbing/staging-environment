import { ALSO_FROM_J_BLANTON, GENERAL_SERVICE_MENU } from '@/lib/content/general-service-menu';

/** T-036 — the groups inside `.svc-dir-grid` on the homepage and the 7 town pages (each page's own CSS styles them). */
export default function GeneralServiceGroups() {
  return (
    <>
      {[...GENERAL_SERVICE_MENU, ALSO_FROM_J_BLANTON].map((g) => {
        const external = g === ALSO_FROM_J_BLANTON;
        return (
          <details className="svc-grp" key={g.label} open>
            <summary>
              <span className="svc-grp-t">
                {g.label}
                {external ? null : <span className="svc-grp-n">({g.items.length})</span>}
              </span>
              <span className="svc-grp-i" aria-hidden="true">
                +
              </span>
            </summary>
            <ul>
              {g.items.map((it) => (
                <li key={it.href}>
                  {external ? (
                    <a href={it.href} target="_blank" rel="noopener">
                      {it.label}{' '}
                      <span className="svc-ext" aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" focusable="false">
                          <path d="M7 17L17 7" />
                          <path d="M8 7h9v9" />
                        </svg>
                      </span>
                    </a>
                  ) : (
                    <a href={it.href}>{it.label}</a>
                  )}
                </li>
              ))}
            </ul>
          </details>
        );
      })}
    </>
  );
}
