const fs = require('fs');
let css = fs.readFileSync('c:/Users/USER/Desktop/Tutulacion/pagweb/florsys/web/styles.css', 'utf8');

const replacements = {
  'var(--color-rose-red)': 'var(--color-brand)',
  'var(--color-rose-pink)': 'var(--color-brand-light)',
  'var(--color-rose-coral)': 'var(--color-brand-light)',
  'var(--color-rose-magenta)': 'var(--color-brand)',
  'var(--color-rose-deep)': 'var(--color-brand-dark)',
  'var(--color-leaf-green)': 'var(--color-brand)',
  'var(--color-stem-green)': 'var(--color-brand)',
  'var(--color-forest)': 'var(--color-brand-dark)',
  'var(--color-lime)': 'var(--color-brand-light)',
  'var(--color-white)': '#FFFFFF',
  'var(--color-cream)': 'var(--color-bg)',
  'var(--color-light-gray)': 'var(--color-bg)',
  'var(--color-gray)': 'var(--color-text-light)',
  'var(--color-dark-gray)': 'var(--color-text)',
  'var(--color-charcoal)': '#1A2942',
  'var(--color-gold)': 'var(--color-gold)',
  'var(--color-amber)': 'var(--color-gold)',
  'var(--gradient-rose)': 'var(--gradient-brand)',
  'var(--gradient-sunset)': 'var(--gradient-gold)',
  'var(--gradient-nature)': 'var(--gradient-brand)',
  'var(--gradient-premium)': 'var(--gradient-dark)',
  'var(--shadow-rose)': 'var(--shadow-lg)'
};

for (const [oldVar, newVar] of Object.entries(replacements)) {
  const regex = new RegExp(oldVar.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&'), 'g');
  css = css.replace(regex, newVar);
}

// Additional fix for specific background rule in hero section
css = css.replace('rgba(220, 20, 60, 0.05)', 'rgba(55, 106, 51, 0.05)');
css = css.replace('rgba(46, 125, 50, 0.05)', 'rgba(55, 106, 51, 0.10)');
css = css.replace('rgba(220, 20, 60, 0.35)', 'rgba(55, 106, 51, 0.35)');

fs.writeFileSync('c:/Users/USER/Desktop/Tutulacion/pagweb/florsys/web/styles.css', css);
console.log("Colors replaced successfully!");
