import { FC, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  CardMedia,
  CardContent,
  Typography,
  Container,
  Card,
  Grid2,
  CircularProgress,
} from '@mui/material';

//hooks
import useFetch from '@hooks/useFetch';
import useModal from '@hooks/useModal';

//interfaces
import { catsTypes } from '@interfaces/catsTypes';

//components
import CatBreedsModal from '@/pages/Cats/partials/CatBreedsModal';

const CatProfile: FC = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const { isOpen, manageModal } = useModal();

  const { isLoading, data, fetchData } = useFetch(`/images/${id}`, {
    method: 'get',
    defaultValue: null,
  });

  const initialParams = {
    breed_ids: [data?.breeds[0].id],
    limit: 5,
  };

  const {
    isLoading: isLoadingMoreData,
    data: moreData,
    fetchData: fetchModalData,
  } = useFetch('/images/search', {
    method: 'get',
    defaultValue: [],
    params: initialParams,
    fetchOnLoad: false,
  });

  useEffect(() => {
    manageModal(false);
    fetchData();
  }, [id]);

  const goToProfile = (data: catsTypes) => {
    navigate(`/cat/${data.id}`);
  };

  const openBreedModal = () => {
    manageModal(true);

    fetchModalData();
  };

  return (
    <section key={data?.id}>
      <CatBreedsModal
        data={moreData}
        open={isOpen}
        handleClose={() => manageModal(false)}
        isLoading={isLoadingMoreData}
        showMore={goToProfile}
      />

      <Container maxWidth="md" sx={{ py: 10 }}>
        {!isLoading ? (
          <div>
            {data?.breeds &&
              data.breeds.map((breed: any, index: number) => (
                <Card key={index}>
                  <CardMedia component="img" alt="green iguana" height="140" image={data.url} />
                  <CardContent>
                    <Typography
                      gutterBottom
                      variant="h5"
                      component="div"
                      onClick={() => openBreedModal()}
                    >
                      {breed.name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {breed.description}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
          </div>
        ) : (
          <Grid2 container justifyContent="center">
            <CircularProgress sx={{ mt: 10 }} size={60} />
          </Grid2>
        )}
      </Container>
    </section>
  );
};

export default CatProfile;
