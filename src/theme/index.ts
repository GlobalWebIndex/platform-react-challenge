export const theme = {
  colors: {
    primary: '#f1356d',
    active: '#f5d3dc',
    hover: '#fcdce5',
    background: '#ffffff',
    text: '#333',
    highlight: '#ff4081',
    border: '#d1d1d1',
  },
  spacing: (...args: number[]) => args.map((factor) => `${factor * 8}px`).join(' '),
}

export type AppTheme = typeof theme
