import { useState } from 'react'
import { useParams } from 'react-router-dom'
import styled from '@emotion/styled'

import useCatImage from '../../hooks/useCatImage'
import { TCatId } from '../../@types'
import CatImage from '../CatImage'
import CustomButton from '../common/CustomButton'
import useFavourites from '../../hooks/useFavourites'
import { addFavouriteApi, deleteFavouriteApi } from '../../api'
import { errorMessages } from '../../constants'
import CatBreeds from '../CatBreeds'

const CatDetailsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
`

const CatDetails = () => {
  const { catId } = useParams() as { catId: TCatId }

  const { catImage, isLoading, error } = useCatImage(catId)
  const {
    favourites,
    isLoading: isLoadingFavourite,
    error: errorFavourite,
    refetchFavourites,
  } = useFavourites(catId)

  const [isUpdatingFavourite, setIsUpdatingFavourite] = useState(false)
  const [updateFavouriteError, setUpdateFavouriteError] = useState<
    string | null
  >(null)

  const isFavourite = favourites.length === 1

  const handleUpdateFavourite = async () => {
    setIsUpdatingFavourite(true)

    const updateFavouriteApi = isFavourite
      ? () => deleteFavouriteApi(favourites[0].id)
      : () => addFavouriteApi(catId)

    updateFavouriteApi()
      .then((res) => {
        if (res.message === 'SUCCESS') {
          refetchFavourites(catId)
        } else {
          throw new Error(errorMessages.apiUpdate)
        }
      })
      .catch((error) => {
        if (error instanceof Error) {
          setUpdateFavouriteError(error.message)
        } else {
          setUpdateFavouriteError(errorMessages.generic)
        }
      })
      .finally(() => {
        setIsUpdatingFavourite(false)
      })
  }

  let buttonMessage

  if (isUpdatingFavourite || isLoadingFavourite) {
    buttonMessage = 'Loading...'
  } else if (updateFavouriteError) {
    buttonMessage = updateFavouriteError
  } else {
    buttonMessage = isFavourite
      ? 'Remove from favourites'
      : 'Add as a favourite'
  }

  const displayFavouriteButton = !errorFavourite
  const isButtonDisabled =
    isUpdatingFavourite || isLoadingFavourite || Boolean(updateFavouriteError)

  return (
    <>
      {isLoading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {catImage && (
        <CatDetailsWrapper>
          <CatImage imgSrc={catImage.url} catId={catImage.id} />
          <CatBreeds breeds={catImage.breeds || []} />
          {displayFavouriteButton && (
            <CustomButton
              text={buttonMessage}
              onClick={() => {
                handleUpdateFavourite()
              }}
              disabled={isButtonDisabled}
            />
          )}
        </CatDetailsWrapper>
      )}
    </>
  )
}

export default CatDetails
