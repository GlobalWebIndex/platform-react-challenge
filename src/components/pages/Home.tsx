import { FC } from 'react'
import styled from '@emotion/styled'
import useGetCatImages from '../../hooks/usePaginatedCatImages'
import { theme } from '../../theme'
import CatImage from '../common/CatImage'
import CustomButton from '../common/CustomButton'
import { Link } from 'react-router-dom'

const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-gap: ${theme.spacing(1.5)};
`

const Home: FC = () => {
  const { data, loading, error, loadMore } = useGetCatImages()

  return (
    <>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {data.length > 0 && (
        <GridContainer>
          {data.map((cat) => (
            <Link key={cat.id} to={`/cat/${cat.id}`}>
              <CatImage imgSrc={cat.url} catId={cat.id} />
            </Link>
          ))}
        </GridContainer>
      )}
      <CustomButton text="Load more" onClick={loadMore} disabled={loading} />
    </>
  )
}

export default Home
