/**
 * PageToolbar — the single reusable toolbar for every dashboard page.
 *
 * Layout (always on one line on desktop):
 *   [LEFT: title + subtitle]   [CENTER: search]   [RIGHT: action buttons]
 *
 * Props:
 *   title        string   — page title (h1)
 *   subtitle     string   — count / description line below title
 *   search       string   — controlled search value
 *   onSearch     fn       — called with new string value
 *   searchPlaceholder string
 *   actions      ReactNode — buttons rendered on the right (use <PageToolbar.Btn>)
 */

const PageToolbar = ({
  title,
  subtitle,
  search,
  onSearch,
  searchPlaceholder = 'Search…',
  actions,
}) => {
  return (
    <div style={styles.toolbar}>
      {/* LEFT */}
      <div style={styles.left}>
        {title && (
          <h1 style={styles.title}>{title}</h1>
        )}
        {subtitle && (
          <p style={styles.subtitle}>{subtitle}</p>
        )}
      </div>

      {/* CENTER — search (only rendered when onSearch is provided) */}
      {onSearch != null && (
        <div style={styles.searchWrap}>
          <svg
            style={styles.searchIcon}
            width="15" height="15" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8"/>
            <path d="M21 21l-4.35-4.35"/>
          </svg>
          <input
            type="text"
            value={search ?? ''}
            onChange={(e) => onSearch(e.target.value)}
            placeholder={searchPlaceholder}
            style={styles.searchInput}
            onFocus={(e) => {
              e.target.style.borderColor = 'rgba(16,185,129,0.5)';
              e.target.style.boxShadow = '0 0 0 3px rgba(16,185,129,0.1)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = 'rgba(71,85,105,0.6)';
              e.target.style.boxShadow = 'none';
            }}
          />
        </div>
      )}

      {/* RIGHT — action buttons */}
      {actions && (
        <div style={styles.right}>
          {actions}
        </div>
      )}
    </div>
  );
};

// ── Inline styles (all hardcoded, no Tailwind) ────────────────────────────────
const styles = {
  toolbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
    flexWrap: 'nowrap',       // NEVER wrap on desktop
    minWidth: 0,
    marginBottom: 24,
  },

  left: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    flexShrink: 0,
    gap: 2,
  },

  title: {
    margin: 0,
    fontSize: '1.15rem',
    fontWeight: 700,
    color: '#F8FAFC',
    letterSpacing: '-0.02em',
    whiteSpace: 'nowrap',
    fontFamily: "'Plus Jakarta Sans', Inter, sans-serif",
  },

  subtitle: {
    margin: 0,
    fontSize: '0.78rem',
    color: '#64748B',
    whiteSpace: 'nowrap',
  },

  searchWrap: {
    position: 'relative',
    display: 'flex',
    flex: 1,
    minWidth: 250,
    maxWidth: 500,
  },

  searchIcon: {
    position: 'absolute',
    left: 10,
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#64748B',
    pointerEvents: 'none',
    zIndex: 1,
  },

  searchInput: {
    flex: 1,
    width: 'auto',
    boxSizing: 'border-box',
    background: 'rgba(30,41,59,0.7)',
    border: '1px solid rgba(71,85,105,0.6)',
    borderRadius: 10,
    paddingLeft: 32,
    paddingRight: 12,
    paddingTop: 7,
    paddingBottom: 7,
    fontSize: '0.85rem',
    color: '#F8FAFC',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    fontFamily: 'Inter, sans-serif',
  },

  right: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    flexShrink: 0,
    flexWrap: 'nowrap',
  },
};

// ── Helper: toolbar button that never wraps ───────────────────────────────────
PageToolbar.Btn = function ToolbarBtn({ children, onClick, variant = 'secondary', icon }) {
  const isPrimary = variant === 'primary';
  return (
    <button
      onClick={onClick}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '7px 14px',
        borderRadius: 9,
        border: isPrimary ? 'none' : '1px solid rgba(71,85,105,0.55)',
        background: isPrimary
          ? 'linear-gradient(135deg,#10B981,#059669)'
          : 'rgba(30,41,59,0.6)',
        color: isPrimary ? '#fff' : '#94A3B8',
        fontSize: '0.8rem',
        fontWeight: 600,
        cursor: 'pointer',
        whiteSpace: 'nowrap',
        transition: 'all 0.15s ease',
        fontFamily: 'Inter, sans-serif',
        boxShadow: isPrimary ? '0 2px 10px rgba(16,185,129,0.3)' : 'none',
      }}
      onMouseEnter={(e) => {
        if (isPrimary) {
          e.currentTarget.style.opacity = '0.9';
        } else {
          e.currentTarget.style.background = 'rgba(51,65,85,0.8)';
          e.currentTarget.style.color = '#F8FAFC';
        }
      }}
      onMouseLeave={(e) => {
        if (isPrimary) {
          e.currentTarget.style.opacity = '1';
        } else {
          e.currentTarget.style.background = 'rgba(30,41,59,0.6)';
          e.currentTarget.style.color = '#94A3B8';
        }
      }}
    >
      {icon && <span style={{ display: 'flex', alignItems: 'center' }}>{icon}</span>}
      {children}
    </button>
  );
};

export default PageToolbar;
