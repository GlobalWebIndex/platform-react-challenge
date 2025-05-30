export const createShouldForwardProp = (excludedProps: string[]) => {
  return (prop: string) => !excludedProps.includes(prop)
}
