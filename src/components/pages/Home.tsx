import { FC } from 'react'
import { Link, useLocation } from 'react-router-dom'

import useCatImages from '../../hooks/useCatImages'
import CustomButton from '../common/CustomButton'
import GridContainer from '../common/GridContainer'
import Loader from '../common/Loader'
import ErrorMessage from '../common/ErrorMessage'
import CatImage from '../CatImage'

const Home: FC = () => {
  const location = useLocation()
  const { catImages, isLoading, error, loadMore } = useCatImages()

  const buttonContent = isLoading ? <Loader size="sm" /> : 'Load more'

  const hasError = Boolean(error)

  return (
    <>
      {catImages.length === 0 && isLoading && <Loader size="lg" />}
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
            onClick={loadMore}
            disabled={isLoading || hasError}
            dataTestId="load-more-button"
          >
            {buttonContent}
          </CustomButton>
        </>
      )}
      {hasError && <ErrorMessage text={error as string} />}
    </>
  )
}

export default Home
