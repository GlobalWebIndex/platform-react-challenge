import { FC } from 'react';
import { Grid2 } from '@mui/material';
import { catsTypes } from '@interfaces/catsTypes';
import CatCard from '@pages/Cats/partials/CatCard';

interface CatsListProps {
  list: Array<object>;
  showMore: Function;
}

const CatsList: FC<CatsListProps> = ({ list, showMore }) => {
  return (
    <Grid2 container justifyContent="center">
      {list.map((value: catsTypes, key: number) => (
        <Grid2 size={{ xs: 6 }} sx={{ p: 4 }} key={key}>
          <CatCard data={value} showMore={showMore} />
        </Grid2>
      ))}
    </Grid2>
  );
};

export default CatsList;
