module.exports = {
  content: ['./index.html', './js/*.js', './admin/*.php', './includes/*.php'],
  theme: { extend: {
    colors: { page: 'var(--page)', panel: 'var(--panel)', ink: 'var(--ink)', soft: 'var(--soft)', line: 'var(--line)',
      link: 'var(--link)', hero: 'var(--hero)', heroink: 'var(--heroink)', strip: 'var(--strip)', peach: '#FED7A5', clay: '#9E6752', bark: '#6B3F2F', cocoa: '#3B2019' },
    fontFamily: { sans: ['Archivo', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'] },
  } },
};
