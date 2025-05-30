export const theme = {
  colors: {
    primary: '#f1356d',
    active: '#f5d3dc',
    hover: '#fcdce5',
    white: '#f5f5f5',
    text: '#333',
    highlight: '#ff4081',
    border: '#f2f2f2',
  },
  spacing: (...args: number[]) => args.map((factor) => `${factor * 8}px`).join(' '),
}

export type AppTheme = typeof theme
