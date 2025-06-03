import { FC } from 'react'
import { Link, useLocation } from 'react-router-dom'
import styled from '@emotion/styled'

import useBreeds from '../../hooks/useBreeds'
import GridContainer from '../common/GridContainer'
import Loader from '../common/Loader'
import ErrorMessage from '../common/ErrorMessage'
import BreedCard from '../BreedCard'

const Header = styled.h3`
  width: 100%;
`

const Breeds: FC = () => {
  const location = useLocation()
  const { breeds, isLoading, error } = useBreeds()

  return (
    <>
      <Header>Breeds Page</Header>
      {isLoading && <Loader size="lg" />}
      {error && <ErrorMessage text={error} />}
      <GridContainer>
        {breeds.length > 0 &&
          breeds.map((breed) => (
            <Link
              key={breed.id}
              to={`/breed/${breed.id}`}
              state={{ backgroundLocation: location }}
            >
              <BreedCard breed={breed} />
            </Link>
          ))}
      </GridContainer>
    </>
  )
}

export default Breeds
