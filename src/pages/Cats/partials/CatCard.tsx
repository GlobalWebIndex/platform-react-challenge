import { FC } from 'react';
import { Card, CardMedia } from '@mui/material';
import { catsTypes } from '@interfaces/catsTypes';
import styled from 'styled-components';

interface CatCardProps {
  data: catsTypes;
  showMore?: Function;
}

const CardAction = styled.div<{ hasbreed: boolean }>`
  &:hover {
    cursor: ${(props) => (props.hasbreed ? 'pointer' : 'default')};
  }
`;

const CatCard: FC<CatCardProps> = ({ data, showMore }) => {
  const onClick = () => {
    if (showMore && data?.breeds?.length) showMore(data);
  };

  const hasBreed = Boolean(showMore && data?.breeds?.length);

  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardAction hasbreed={hasBreed} onClick={() => onClick()}>
        <CardMedia component="img" height="140" image={data.url} />
      </CardAction>
    </Card>
  );
};

export default CatCard;
