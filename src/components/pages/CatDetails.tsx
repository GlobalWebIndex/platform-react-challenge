import { useParams } from 'react-router-dom'
import useCatImage from '../../hooks/useCatImage'
import { TCatId } from '../../@types'
import CatImage from '../common/CatImage'
import CustomButton from '../common/CustomButton'
import styled from '@emotion/styled'
import useFavourites from '../../hooks/useFavourites'

const CatDetailsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`

const CatDetails = () => {
  const { catId } = useParams()

  const { catImage, loading, error } = useCatImage(catId as TCatId)
  const {
    favourites,
    loading: loadingFavourites,
    error: errorFavourites,
  } = useFavourites(catId as TCatId)

  const isFavourite = favourites.length > 0

  const buttonMessage = isFavourite ? 'Remove from favourites' : 'Add as a favourite'

  return (
    <>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {catImage && (
        <CatDetailsWrapper>
          <CatImage imgSrc={catImage.url} catId={catImage.id} />
          {!loadingFavourites && !errorFavourites && (
            <CustomButton text={buttonMessage} onClick={() => window.history.back()} />
          )}
        </CatDetailsWrapper>
      )}
    </>
  )
}
export default CatDetails
