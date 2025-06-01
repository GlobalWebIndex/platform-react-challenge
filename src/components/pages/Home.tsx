import { FC } from 'react'
import { Link, useLocation } from 'react-router-dom'

import useCatImages from '../../hooks/useCatImages'
import CatImage from '../CatImage'
import CustomButton from '../common/CustomButton'
import GridContainer from '../common/GridContainer'

const Home: FC = () => {
  const location = useLocation()
  const { catImages, isLoading, error, loadMore } = useCatImages()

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
          <CustomButton
            text="Load more"
            onClick={loadMore}
            disabled={isLoading}
          />
        </>
      )}
      {isLoading && <p>Loading...</p>}
      {error && <p>{error}</p>}
    </>
  )
}

export default Home
