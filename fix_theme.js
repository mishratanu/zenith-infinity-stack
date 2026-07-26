const fs = require('fs');
const path = require('path');

// ── helpers ──────────────────────────────────────────────────
const PRIMARY   = '#00E5A8';   // teal
const SECONDARY = '#7C3AED';   // violet
const BG        = '#0B1020';
const SURFACE   = '#111827';
const SURFACE2  = '#1A2235';

function replaceAll(str, map) {
  for (const [from, to] of map) {
    str = str.split(from).join(to);
  }
  return str;
}

// ── CSS fix ──────────────────────────────────────────────────
const cssPath = path.join(__dirname, 'frontend/src/index.css');
let css = fs.readFileSync(cssPath, 'utf8');

css = `@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap');
@import 'tailwindcss';

/* ─── Design Tokens ─────────────────────────────────────── */
:root {
  --bg:        ${BG};
  --bg-2:      ${SURFACE};
  --card:      ${SURFACE};
  --card-2:    ${SURFACE2};
  --primary:   ${PRIMARY};
  --secondary: ${SECONDARY};
  --accent:    #4ADE80;
  --text:      #F8FAFC;
  --muted:     #94A3B8;
  --border:    rgba(255,255,255,0.07);
  --glow-p:    rgba(0,229,168,0.15);
  --glow-s:    rgba(124,58,237,0.12);
}

/* ─── Reset ─────────────────────────────────────────────── */
*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

html   { background: var(--bg); scroll-behavior: smooth; }

body {
  font-family: 'Inter', -apple-system, sans-serif;
  background: var(--bg);
  color: var(--text);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  overflow-x: hidden;
}

/* Headings use Space Grotesk */
h1,h2,h3,h4 { font-family: 'Space Grotesk', sans-serif; line-height: 1.2; }

/* ─── Scrollbar ─────────────────────────────────────────── */
::-webkit-scrollbar        { width: 5px; }
::-webkit-scrollbar-track  { background: var(--bg); }
::-webkit-scrollbar-thumb  { background: rgba(0,229,168,0.18); border-radius: 3px; }

/* ─── Background radial glow ────────────────────────────── */
.page-glow {
  position: fixed; inset: 0; z-index: -1; pointer-events: none;
  background:
    radial-gradient(ellipse 70% 55% at 75% 20%, rgba(0,229,168,0.08) 0%, transparent 60%),
    radial-gradient(ellipse 55% 45% at 15% 75%, rgba(124,58,237,0.07) 0%, transparent 55%),
    var(--bg);
}

/* ─── Grid pattern (hero bg) ────────────────────────────── */
.grid-bg {
  background-image:
    linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
  background-size: 48px 48px;
}

/* ─── Glass Card ─────────────────────────────────────────── */
.glass-card {
  background: rgba(17,24,39,0.75);
  border: 1px solid rgba(255,255,255,0.07);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 16px;
  box-shadow:
    0 4px 24px rgba(0,0,0,0.4),
    inset 0 1px 0 rgba(255,255,255,0.05);
  transition: box-shadow 0.3s ease, transform 0.3s ease;
}

.glass-card-hover:hover {
  transform: translateY(-4px);
  box-shadow:
    0 12px 40px rgba(0,0,0,0.5),
    0 0 0 1px rgba(0,229,168,0.12),
    inset 0 1px 0 rgba(255,255,255,0.07);
}

.g-card {
  background: rgba(17,24,39,0.7);
  border: 1px solid var(--border);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.05);
}

.g-card-sm {
  background: rgba(26,34,53,0.85);
  border: 1px solid var(--border);
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.3);
}

/* hover lift */
.lift { transition: transform 0.28s cubic-bezier(.2,1,.4,1), box-shadow 0.28s ease; }
.lift:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0,229,168,0.12), inset 0 1px 0 rgba(255,255,255,0.08);
}

/* ─── Buttons ─────────────────────────────────────────────── */
.btn-primary {
  display: inline-flex; align-items: center; gap: 8px;
  background: linear-gradient(135deg, ${PRIMARY} 0%, #00C896 100%);
  color: #0B1020;
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  font-size: 14px;
  padding: 13px 26px;
  border-radius: 12px;
  border: none; cursor: pointer;
  transition: filter 0.2s, transform 0.2s, box-shadow 0.2s;
  box-shadow: 0 0 20px rgba(0,229,168,0.3);
  text-decoration: none;
}
.btn-primary:hover { filter: brightness(1.1); transform: translateY(-2px); box-shadow: 0 0 32px rgba(0,229,168,0.5); }

.btn-secondary {
  display: inline-flex; align-items: center; gap: 8px;
  background: rgba(255,255,255,0.06);
  color: #F8FAFC;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 14px;
  padding: 12px 24px;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.1);
  cursor: pointer;
  transition: background 0.2s, transform 0.2s, border-color 0.2s;
  text-decoration: none;
}
.btn-secondary:hover { background: rgba(255,255,255,0.10); border-color: rgba(0,229,168,0.25); transform: translateY(-2px); }

/* legacy aliases */
.btn-p { display: inline-flex; align-items: center; gap: 8px; background: ${PRIMARY}; color: #0B1020; font-family: 'Inter', sans-serif; font-weight: 700; font-size: 14px; padding: 13px 26px; border-radius: 12px; border: none; cursor: pointer; transition: filter 0.2s, transform 0.2s; box-shadow: 0 0 20px rgba(0,229,168,0.3); text-decoration: none; }
.btn-p:hover { filter: brightness(1.1); transform: translateY(-2px); }
.btn-s { display: inline-flex; align-items: center; gap: 8px; background: rgba(255,255,255,0.06); color: #fff; font-family: 'Inter', sans-serif; font-weight: 600; font-size: 14px; padding: 13px 24px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.10); cursor: pointer; transition: background 0.2s, transform 0.2s; text-decoration: none; }
.btn-s:hover { background: rgba(255,255,255,0.10); transform: translateY(-2px); }

/* ─── Gradient text ───────────────────────────────────────── */
.t-grad {
  background: linear-gradient(135deg, ${PRIMARY} 0%, #7C3AED 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.t-grad-blue {
  background: linear-gradient(135deg, ${PRIMARY} 0%, #00C896 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.text-gradient-purple-blue {
  background: linear-gradient(135deg, ${PRIMARY} 0%, ${SECONDARY} 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* ─── Badge pill ─────────────────────────────────────────── */
.badge {
  display: inline-flex; align-items: center; gap: 6px;
  font-family: 'Inter', sans-serif;
  font-size: 11px; font-weight: 700;
  text-transform: uppercase; letter-spacing: 0.08em;
  padding: 5px 12px; border-radius: 100px;
  border: 1px solid rgba(0,229,168,0.3);
  background: rgba(0,229,168,0.08);
  color: ${PRIMARY};
}

/* ─── Section spacing ─────────────────────────────────────── */
.section { padding: 128px 0; }

/* ─── Container ───────────────────────────────────────────── */
.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 32px;
}
@media (max-width: 768px) { .container { padding: 0 16px; } }

/* ─── Divider ─────────────────────────────────────────────── */
.divider { border: none; border-top: 1px solid var(--border); }

/* ─── Pulse dot ──────────────────────────────────────────── */
.pulse-dot {
  width: 7px; height: 7px; border-radius: 50%;
  animation: pulse 2s ease-in-out infinite;
}
@keyframes pulse {
  0%,100% { opacity: 1; transform: scale(1); }
  50%      { opacity: 0.5; transform: scale(0.8); }
}

/* ─── Float animation ────────────────────────────────────── */
@keyframes float {
  0%,100% { transform: translateY(0); }
  50%      { transform: translateY(-8px); }
}
.float  { animation: float 6s ease-in-out infinite; }
.float2 { animation: float 8s ease-in-out infinite 1.5s; }
.float3 { animation: float 7s ease-in-out infinite 3s; }

/* ─── Fade-up entrance ─────────────────────────────────────── */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}
.fade-up   { animation: fadeUp 0.6s ease forwards; }
.delay-1   { animation-delay: 0.1s; }
.delay-2   { animation-delay: 0.2s; }
.delay-3   { animation-delay: 0.3s; }
.delay-4   { animation-delay: 0.4s; }

/* ─── Responsive grid helpers ─────────────────────────────── */
.grid-12 { display: grid; grid-template-columns: repeat(12, 1fr); gap: 24px; }

/* ─── Scrollbar / focus ring ──────────────────────────────── */
:focus-visible { outline: 2px solid ${PRIMARY}; outline-offset: 2px; }
`;

fs.writeFileSync(cssPath, css, 'utf8');
console.log('Updated: index.css');

// ── JSX color replacements ─────────────────────────────────
const walkSync = (dir, filelist = []) => {
  fs.readdirSync(dir).forEach(file => {
    const fp = path.join(dir, file);
    if (fs.statSync(fp).isDirectory()) {
      if (!['node_modules', '.git', 'dist'].includes(file)) filelist = walkSync(fp, filelist);
    } else if (fp.endsWith('.jsx') || fp.endsWith('.tsx')) {
      filelist.push(fp);
    }
  });
  return filelist;
};

const files = walkSync(path.join(__dirname, 'frontend/src'));

// color class map  (ordered: most-specific first)
const colorMap = [
  // Red → teal (primary)
  ['from-red-500 to-rose-600',   'from-[#00E5A8] to-[#00C896]'],
  ['from-red-600 to-rose-700',   'from-[#00C896] to-[#00A87A]'],
  ['hover:from-red-600',         'hover:from-[#00C896]'],
  ['hover:to-rose-700',          'hover:to-[#00A87A]'],
  ['shadow-red-500/30',          'shadow-[#00E5A8]/20'],
  ['shadow-red-500/20',          'shadow-[#00E5A8]/15'],
  ['bg-red-600/30',              'bg-[#00E5A8]/15'],
  ['bg-red-500/10',              'bg-[#00E5A8]/10'],
  ['bg-red-500/20',              'bg-[#00E5A8]/10'],
  ['border-red-500/30',          'border-[#00E5A8]/25'],
  ['border-red-500/20',          'border-[#00E5A8]/20'],
  ['text-red-400',               'text-[#00E5A8]'],
  ['text-red-300',               'text-[#4AE5BE]'],
  ['text-red-600',               'text-[#00E5A8]'],
  ['text-red-500',               'text-[#00E5A8]'],
  ['bg-red-600',                 'bg-[#00E5A8]'],
  ['bg-red-500',                 'bg-[#00E5A8]'],
  ['from-red-400',               'from-[#00E5A8]'],
  ['to-rose-600',                'to-[#7C3AED]'],
  ['to-rose-500',                'to-[#7C3AED]'],
  ['from-red-500',               'from-[#00E5A8]'],

  // Rose → violet/secondary
  ['bg-rose-500/20',             'bg-[#7C3AED]/15'],
  ['bg-rose-500/10',             'bg-[#7C3AED]/10'],
  ['border-rose-500/30',         'border-[#7C3AED]/25'],
  ['border-rose-500/20',         'border-[#7C3AED]/20'],
  ['text-rose-400',              'text-[#7C3AED]'],
  ['text-rose-300',              'text-[#A78BFA]'],
  ['text-rose-200',              'text-[#C4B5FD]'],
  ['bg-rose-900/90',             'bg-[#7C3AED]/70'],
  ['border-rose-400',            'border-[#7C3AED]/50'],
  ['border-t-rose-500',          'border-t-[#7C3AED]'],

  // Old backgrounds
  ['bg-[#0B0F1A]/90',            'bg-[#0B1020]/90'],
  ['bg-[#0B0F1A]/95',            'bg-[#0B1020]/95'],
  ['bg-[#0F1424]',               'bg-[#111827]'],
  ['bg-[#0B0F1A]',               'bg-[#0B1020]'],

  // Hex chart colors
  ['#E11D48',                    '#00E5A8'],
  ['#FB7185',                    '#00C896'],

  // Container padding standardize
  ['px-6 lg:px-8',               'px-8'],

  // Section spacings – normalize to py-32 (128px)
  ['py-16 relative',             'py-32 relative'],
  ['py-20 relative',             'py-32 relative'],
  ['py-24 relative',             'py-32 relative'],
  ['py-28 relative',             'py-32 relative'],

  // Remove leftover "my-10" sprinkled in from earlier
  [' my-10 ',                    ' '],
  [' my-10"',                    '"'],
];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  const original = content;

  content = replaceAll(content, colorMap);

  // Standardize container selectors
  content = content.split('max-w-[1280px] mx-auto px-6').join('max-w-[1280px] mx-auto px-8');

  if (content !== original) {
    fs.writeFileSync(file, content, 'utf8');
    console.log('Updated:', path.relative(__dirname, file));
  }
});

console.log('\nDone. All theme & spacing fixes applied.');
