import { FC } from 'react'
import { Link, useLocation } from 'react-router-dom'
import styled from '@emotion/styled'

import useBreeds from '../../hooks/useBreeds'
import GridContainer from '../common/GridContainer'
import CatImage from '../CatImage'

const Header = styled.h3`
  width: 100%;
`

const Breeds: FC = () => {
  const location = useLocation
  const { breeds, isLoading, error } = useBreeds()

  return (
    <>
      <Header>Breeds Page</Header>
      {isLoading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      <GridContainer>
        {breeds.length > 0 &&
          breeds.map((breed) => (
            <Link
              key={breed.id}
              to={`breed/${breed.id}`}
              state={{ backgroundLocation: location }}
            >
              <CatImage imgSrc={breed.image?.url} catId={breed.id} />
              <h4>{breed.name}</h4>
            </Link>
          ))}
      </GridContainer>
    </>
  )
}

export default Breeds
