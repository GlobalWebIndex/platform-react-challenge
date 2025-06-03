import { FC } from 'react'

type TErrorProps = {
  text: string
}

const ErrorMessage: FC<TErrorProps> = ({ text }) => (
  <div data-testid="error">{text}</div>
)

export default ErrorMessage
