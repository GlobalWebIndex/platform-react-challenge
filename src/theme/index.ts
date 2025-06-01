export const theme = {
  colors: {
    primary: '#f1356d',
    active: '#f5d3dc',
    hover: '#fcdce5',
    background: '#ffffff',
    text: {
      dark: '#333333',
      light: '#ffffff',
    },
    highlight: '#ff4081',
    border: '#d1d1d1',
    overlay: '#00000080',
  },
  spacing: (...args: number[]) =>
    args.map((factor) => `${factor * 8}px`).join(' '),
}

export type AppTheme = typeof theme
