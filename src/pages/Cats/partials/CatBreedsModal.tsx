import { FC } from 'react';
import Modal from '@components/Modal';
import { Grid, CircularProgress } from '@mui/material';
import CatsList from '@/pages/Cats/partials/CatsList';

interface CatBreedsModalProps {
  data: Array<object>;
  handleClose: Function;
  open: boolean;
  showMore: Function;
  isLoading: boolean;
}

const CatBreedsModal: FC<CatBreedsModalProps> = ({
  data,
  handleClose,
  open,
  showMore,
  isLoading,
}) => {
  return (
    <Modal open={open} onClose={handleClose} keepMounted>
      {isLoading ? (
        <Grid container justifyContent="center">
          <CircularProgress sx={{ m: 10 }} size={60} />
        </Grid>
      ) : (
        <CatsList list={data} showMore={showMore} />
      )}
    </Modal>
  );
};

export default CatBreedsModal;
