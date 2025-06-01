import { FC } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import { TBreedId } from '../../@types'
import useBreed from '../../hooks/useBreed'
import GridContainer from '../common/GridContainer'
import CatImage from '../CatImage'
import { Link } from 'react-router-dom'

const BreedDetails: FC = () => {
  const location = useLocation()
  const { breedId } = useParams() as { breedId: TBreedId }

  const { breedImages, isLoading, error } = useBreed(breedId)

  const description = breedImages[0]?.breeds[0].description || ''

  return (
    <div>
      {isLoading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      <h2>{breedImages[0]?.breeds[0].name || ''}</h2>
      <GridContainer>
        {breedImages.map((catImg) => (
          <Link
            key={catImg.id}
            to={`/cat/${catImg.id}`}
            state={{ backgroundLocation: location }}
          >
            <CatImage imgSrc={catImg.url} catId={catImg.id} />
          </Link>
        ))}
      </GridContainer>
      <p>{description}</p>
    </div>
  )
}

export default BreedDetails
