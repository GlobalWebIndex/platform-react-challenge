import { FC, useEffect, useState } from 'react';
import { useNavigate, createSearchParams, useSearchParams } from 'react-router-dom';
import { Container, Grid, Typography, CircularProgress } from '@mui/material';

// hooks
import useFetch from '@hooks/useFetch';
import useModal from '@hooks/useModal';

//interfaces
import { CatDataTypes } from '@interfaces/catsTypes';

//components
import Button from '@components/Button';
import CatDetailsModal from '@/pages/Cats/partials/CatDetailsModal';
import CatsList from '@/pages/Cats/partials/CatsList';
import useFavorite from '@hooks/useFavorite';

const Cats: FC = () => {
  let [page, setPage] = useState(1);
  const { isOpen, manageModal, setModaldata, modalData } = useModal();

  const { addFavorite, removeFavorite, isFavorite } = useFavorite();

  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  let urlParams = Object.fromEntries([...searchParams]);

  console.log(urlParams, Object.keys(urlParams).length, 'urlParams');
  const initialParams = {
    limit: 10,
    page,
  };

  const buildedParams = Object.keys(urlParams).length > 0 ? urlParams : initialParams;

  const { isLoading, isLoadingMoreData, data, fetchData, hasError } = useFetch('/images/search', {
    method: 'get',
    params: buildedParams,
    defaultValue: [],
    stackData: true,
  });

  const {
    data: fetchedmodalData,
    fetchData: fetchModalData,
    finishedLoadingData,
  } = useFetch(`/images/${urlParams?.cat_id}`, {
    method: 'get',
    defaultValue: null,
    fetchOnLoad: false,
  });

  console.log(modalData, 'modalData');

  useEffect(() => {
    console.log(initialParams, 'params');

    navigate(
      `/?${createSearchParams({
        limit: String(buildedParams.limit),
        page: String(buildedParams.page),
        ...(urlParams?.cat_id ? { cat_id: String(urlParams.cat_id) } : {}),
      }).toString()}`
    );
  }, [data]);

  useEffect(() => {
    if (finishedLoadingData) {
      setModaldata(fetchedmodalData);
      manageModal(true);
    }
  }, [finishedLoadingData]);

  useEffect(() => {
    if (urlParams?.cat_id) fetchModalData();
  }, [urlParams.cat_id]);

  const loadMorePages = (page: number) => {
    setPage(page + 1);
    fetchData();
  };

  const showMore = (data: CatDataTypes) => {
    setModaldata(data);
    manageModal(true);
    setSearchParams({
      limit: String(buildedParams.limit),
      page: String(buildedParams.page),
      cat_id: String(data.id),
    });
  };

  const handleCloseModal = () => {
    manageModal(false);
    delete urlParams.cat_id;
    setSearchParams(urlParams);
  };

  const favorite = (data: CatDataTypes) => {
    console.log(data, 'data');
    if (isFavorite(data)) removeFavorite(data);
    else addFavorite(data);
  };

  return (
    <>
      <CatDetailsModal
        data={modalData}
        open={isOpen}
        handleClose={() => handleCloseModal()}
        favorite={favorite}
        isFavorite={isFavorite(modalData)}
      />
      <Container sx={{ pb: 10 }}>
        <section>
          <Grid container justifyContent="center" sx={{ my: 4 }}>
            <Typography variant="h1" sx={{ color: 'text.primary' }}>
              Cats World
            </Typography>
          </Grid>
        </section>
        <section>
          {isLoading && !hasError ? (
            <Grid container justifyContent="center">
              <CircularProgress sx={{ mt: 10 }} size={60} />
            </Grid>
          ) : (
            <CatsList list={data} showMore={showMore} />
          )}
        </section>
        {(hasError || data.length == 0) && !isLoading && (
          <Grid container justifyContent="center">
            No data to show
          </Grid>
        )}
        <section></section>
        {!isLoading && !hasError && (
          <section>
            <Grid container justifyContent="center">
              <Button
                sx={{ mt: 4 }}
                variant="contained"
                text="load more"
                loading={isLoadingMoreData}
                onClick={() => loadMorePages(page)}
              />
            </Grid>
          </section>
        )}
      </Container>
    </>
  );
};

export default Cats;
