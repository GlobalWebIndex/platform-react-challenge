import { useState } from 'react'
import { useParams } from 'react-router-dom'
import styled from '@emotion/styled'

import { TCatId } from '../../@types'
import useCatImage from '../../hooks/useCatImage'
import useFavourites from '../../hooks/useFavourites'
import CustomButton from '../common/CustomButton'
import Loader from '../common/Loader'
import ErrorMessage from '../common/ErrorMessage'
import CatImage from '../CatImage'
import CatBreeds from '../CatBreeds'
import { addFavouriteApi, deleteFavouriteApi } from '../../api'
import { errorMessages } from '../../constants'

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

  let buttonContent

  if (isUpdatingFavourite || isLoadingFavourite) {
    buttonContent = <Loader />
  } else if (updateFavouriteError) {
    buttonContent = updateFavouriteError
  } else {
    buttonContent = isFavourite
      ? 'Remove from favourites'
      : 'Add as a favourite'
  }

  const displayFavouriteButton = !errorFavourite
  const isButtonDisabled =
    isUpdatingFavourite || isLoadingFavourite || Boolean(updateFavouriteError)

  return (
    <>
      {isLoading && <Loader size="lg" />}
      {error && <ErrorMessage text={error} />}
      {catImage && (
        <CatDetailsWrapper>
          <CatImage imgSrc={catImage.url} catId={catImage.id} />
          <CatBreeds breeds={catImage.breeds || []} />
          {displayFavouriteButton && (
            <CustomButton
              onClick={() => {
                handleUpdateFavourite()
              }}
              disabled={isButtonDisabled}
              dataTestId="update-favourite-button"
            >
              {buttonContent}
            </CustomButton>
          )}
        </CatDetailsWrapper>
      )}
    </>
  )
}

export default CatDetails
