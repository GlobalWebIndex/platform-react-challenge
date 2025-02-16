import { FC, ReactNode } from 'react';
import { Link } from 'react-router-dom';
// import Typography from '@mui/material/Typography';
// import Link from '@mui/material/Link';

interface LinkProps {
  path: string;
  children: ReactNode;
}

const LinkRoute: FC<LinkProps> = ({ path, children }) => {
  return (
    <div>
      <Link to={path}>{children}</Link>
    </div>
  );
};

export default LinkRoute;
