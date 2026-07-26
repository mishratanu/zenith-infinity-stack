const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'frontend/src/pages/Landing/LandingPage.jsx');
let content = fs.readFileSync(filePath, 'utf8');

// Fix remaining section spacings that still use py-32 or other py-XX with relative z-10
// Replace patterns like: <section id="ai-engine" className="py-32 relative z-10 ...">
// with explicit inline style for background and padding

const sectionFixes = [
  // AI section
  [
    'id="ai-engine" className="py-32 relative z-10 border-t border-white/10"',
    'id="ai-engine" style={{ padding: "100px 0", position: "relative", zIndex: 10, borderTop: "1px solid rgba(255,255,255,0.06)", background: "#0B1020" }}'
  ],
  [
    "id=\"ai-engine\" className=\"py-32 relative z-10 border-t border-white/10\"",
    "id=\"ai-engine\" style={{ padding: '100px 0', position: 'relative', zIndex: 10, borderTop: '1px solid rgba(255,255,255,0.06)', background: '#0B1020' }}"
  ],
  // Testimonials
  [
    'className="py-32 relative z-10 border-t border-white/10 bg-grid-pattern',
    'style={{ padding: "100px 0", position: "relative", zIndex: 10, borderTop: "1px solid rgba(255,255,255,0.06)", background: "#0B1020" }} className="bg-grid-pattern'
  ],
  // Pricing
  [
    'id="pricing" className="py-32 relative z-10 border-t border-white/10 text-center"',
    'id="pricing" style={{ padding: "100px 0", position: "relative", zIndex: 10, borderTop: "1px solid rgba(255,255,255,0.06)", background: "#0B1020", textAlign: "center" }}'
  ],
  // FAQ
  [
    'id="faq" className="py-32 relative z-10 border-t border-white/10"',
    'id="faq" style={{ padding: "100px 0", position: "relative", zIndex: 10, borderTop: "1px solid rgba(255,255,255,0.06)", background: "#0B1020" }}'
  ],
  // Any remaining py-32 section patterns
  [' className="py-32 relative z-10 border-t border-white/10">', ' style={{ padding: "100px 0", position: "relative", zIndex: 10, borderTop: "1px solid rgba(255,255,255,0.06)", background: "#0B1020" }}>'],
  // Fix leftover max-w with px-8 inside sections
  ['max-w-[1280px] mx-auto px-8', 'max-w-[1280px] mx-auto', ],
];

// First fix the section patterns
sectionFixes.forEach(([from, to]) => {
  if (content.includes(from)) {
    content = content.split(from).join(to);
    console.log('Fixed:', from.substring(0, 60));
  }
});

// Now find/replace all remaining `max-w-[1280px] mx-auto px-8` that are INSIDE section divs
// with explicit style
content = content.split('max-w-[1280px] mx-auto px-8').join('max-w-[1280px] mx-auto');
// Add padding via inline style where needed
content = content.split('<div className="max-w-[1280px] mx-auto">').join('<div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 32px" }}>');

fs.writeFileSync(filePath, content, 'utf8');
console.log('Done. Section spacing fixed.');
