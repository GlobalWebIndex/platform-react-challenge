import { FC } from 'react';
import { Grid2, Card, Typography } from '@mui/material';

//hooks
import useFavorite from '@hooks/useFavorite';

//components
import CatCard from '@pages/Cats/partials/CatCard';
import Button from '@components/Button';

const FavoriteCats: FC = () => {
  const { favorites, removeFavorite } = useFavorite();

  return (
    <>
      <Grid2 container justifyContent="center" sx={{ my: 4 }}>
        <Typography variant="h1" sx={{ color: 'text.primary' }}>
          Favourite Cats
        </Typography>
      </Grid2>
      {favorites ? (
        <Grid2 container justifyContent="center">
          {favorites.map((value: any, key: number) => (
            <Grid2 size={{ xs: 6, lg: 4 }} sx={{ p: 4 }} key={key}>
              <Card sx={{ maxWidth: 345 }}>
                <CatCard data={value} />
                <Button
                  text="Remove from favorites"
                  sx={{ mt: 2 }}
                  onClick={() => removeFavorite(value)}
                />
              </Card>
            </Grid2>
          ))}
        </Grid2>
      ) : (
        <Grid2 container justifyContent="center">
          <Grid2 size={{ xs: 12 }}>No favorites yet</Grid2>
        </Grid2>
      )}
    </>
  );
};

export default FavoriteCats;
