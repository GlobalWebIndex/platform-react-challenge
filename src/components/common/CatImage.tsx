import type { FC } from 'react'
import styled from '@emotion/styled'

import type { TCatId, TCatUrl } from '../../@types'

const CatImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`

type TCatImageProps = {
  imgSrc: TCatUrl
  catId: TCatId
}
const CatImage: FC<TCatImageProps> = ({ imgSrc, catId }) => {
  return (
    <CatImg
      data-testid={`img-${catId}`}
      key={catId}
      src={imgSrc}
      alt={`Cat with id ${catId}`}
      loading="lazy"
    />
  )
}

export default CatImage
