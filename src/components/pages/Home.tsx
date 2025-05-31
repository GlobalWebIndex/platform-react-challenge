import { FC } from 'react'
import { Link, useLocation } from 'react-router-dom'
import styled from '@emotion/styled'

import useCatImages from '../../hooks/useCatImages'
import { theme } from '../../theme'
import CatImage from '../common/CatImage'
import CustomButton from '../common/CustomButton'

const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-gap: ${theme.spacing(1.5)};
`

const Home: FC = () => {
  const location = useLocation()
  const { catImages, loading, error, loadMore } = useCatImages()

  return (
    <>
      {catImages.length > 0 && (
        <>
          <GridContainer>
            {catImages.map((catImg) => (
              <Link
                key={catImg.id}
                to={`/cat/${catImg.id}`}
                state={{ backgroundLocation: location }}
              >
                <CatImage imgSrc={catImg.url} catId={catImg.id} />
              </Link>
            ))}
          </GridContainer>
          <CustomButton text="Load more" onClick={loadMore} disabled={loading} />
        </>
      )}
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
    </>
  )
}

export default Home
