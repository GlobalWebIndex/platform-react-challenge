import { FC, ReactNode } from 'react';
import { Link } from 'react-router-dom';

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
