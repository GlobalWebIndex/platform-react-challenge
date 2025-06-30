import { FavoritesGrid } from '../../features/cat-favorites/components/favorites-grid';

const FavoritesRoute = () => {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">My Favorite Cats</h2>
      <FavoritesGrid />
    </div>
  );
};

export default FavoritesRoute;
