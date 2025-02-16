import { FC } from 'react';
import Modal from '@components/Modal';
import { CardMedia, CardContent, Typography } from '@mui/material';
import { CatDetailsModalTypes } from '@interfaces/catsTypes';
import LinkRoute from '@components/LinkRoute';
import FavoriteIcon from '@mui/icons-material/Favorite';
import IconButton from '@mui/material/IconButton';

const CatDetailsModal: FC<CatDetailsModalTypes> = ({
  data,
  open,
  handleClose,
  favorite,
  isFavorite,
}) => {
  return (
    <Modal open={open} onClose={handleClose} keepMounted>
      <div>
        {data?.breeds &&
          data.breeds.map((breed: any, index: number) => (
            <div key={index}>
              <CardMedia component="img" alt="green iguana" height="140" image={data.url} />
              <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                  {breed.name}

                  {favorite && (
                    <IconButton
                      color={isFavorite ? 'error' : 'default'}
                      onClick={() => favorite(data)}
                    >
                      <FavoriteIcon />
                    </IconButton>
                  )}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                  {breed.description}
                </Typography>
                <LinkRoute path={`/cat/${data?.id}`}>Learn More</LinkRoute>
              </CardContent>
            </div>
          ))}
      </div>
    </Modal>
  );
};

export default CatDetailsModal;
