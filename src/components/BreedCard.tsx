import { FC } from 'react'
import styled from '@emotion/styled'

import { TBreed } from '../@types'
import CatImage from './CatImage'
import { theme } from '../theme'

const CardWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  width: 100%;
  background-color: ${theme.palette.secondary};
`

type TBreedCardProps = {
  breed: TBreed
}

const BreedCard: FC<TBreedCardProps> = ({ breed }) => {
  return (
    <CardWrapper>
      <CatImage imgSrc={breed.image?.url} catId={breed.id} />
      <h4>{breed.name}</h4>
    </CardWrapper>
  )
}
export default BreedCard
