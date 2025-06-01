import { FC } from 'react'
import { useLocation, Link } from 'react-router-dom'
import styled from '@emotion/styled'
import { TBreeds } from '../@types'
import { theme } from '../theme'

const CatBreedsWrapper = styled.div`
  margin-top: ${theme.spacing(1)};
`

type TCatBreedsProps = {
  breeds: TBreeds
}

const CatBreeds: FC<TCatBreedsProps> = ({ breeds }) => {
  const location = useLocation()

  if (breeds.length === 0) {
    return null
  }

  return (
    <CatBreedsWrapper>
      <strong>Breeds: </strong>
      {breeds.map((breed) => (
        <Link
          to={`/breed/${breed.id}`}
          state={{ backgroundLocation: location }}
          key={breed.id}
        >
          {breed.name}
        </Link>
      ))}
    </CatBreedsWrapper>
  )
}

export default CatBreeds
