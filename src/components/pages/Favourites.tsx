import { FC } from 'react'
import { Link, useLocation } from 'react-router-dom'
import styled from '@emotion/styled'

import useFavourites from '../../hooks/useFavourites'
import Loader from '../common/Loader'
import GridContainer from '../common/GridContainer'
import CatImage from '../CatImage'
import ErrorMessage from '../common/ErrorMessage'

const Header = styled.h3`
  width: 100%;
`

const Favourites: FC = () => {
  const location = useLocation()
  const { favourites, isLoading, error } = useFavourites()

  return (
    <>
      <Header>Favourites Page</Header>
      {isLoading && <Loader size="lg" />}
      {error && <ErrorMessage text={error} />}
      {favourites.length === 0 && !isLoading && (
        <div data-testid="no-favourites">You have no favourite cats...</div>
      )}
      <GridContainer>
        {favourites.length > 0 &&
          favourites.map(({ image }) => (
            <Link
              key={image.id}
              to={`/cat/${image.id}`}
              state={{ backgroundLocation: location }}
            >
              <CatImage imgSrc={image.url} catId={image.id} />
            </Link>
          ))}
      </GridContainer>
    </>
  )
}

export default Favourites
