// Tailwind needs rgb(var(--x) / <alpha-value>) for opacity modifiers to work
// We define CSS vars as raw R G B channel values so Tailwind can inject alpha
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg:   'rgb(var(--bg)   / <alpha-value>)',
        ink:  'rgb(var(--ink)  / <alpha-value>)',
        mut:  'rgb(var(--mut)  / <alpha-value>)',
        gold: 'rgb(var(--gold) / <alpha-value>)',
        warm: 'rgb(var(--warm) / <alpha-value>)',
        sur:  'rgb(var(--sur)  / <alpha-value>)',
        sur2: 'rgb(var(--sur2) / <alpha-value>)',
        red:  'rgb(var(--red)  / <alpha-value>)',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans:    ['"Instrument Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
