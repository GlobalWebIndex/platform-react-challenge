
import { CatItem } from "../../types";
import Card from "./Card";

interface GridProps {
  cats: CatItem[];
  showLoadMore?: boolean;
  onLoadMore?: () => void;
  onCatClick?: (cat: CatItem) => void;
}

const Grid = ({ cats, showLoadMore = false, onLoadMore, onCatClick }: GridProps) => {

  return (
    <div className="mb-4">
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
        {cats.map((cat) => (
          <div key={cat.id} className="col">
            <Card
              cat={cat}
              onClick={() => onCatClick ? onCatClick(cat) : undefined}
            />
          </div>
        ))}
      </div>

      {showLoadMore && (
        <div className="d-flex justify-content-center py-4">
          <button
            onClick={onLoadMore}
            className="btn btn-primary px-4 py-2 rounded-pill shadow"
          >
            Load More
          </button>
        </div>
      )}

    </div>
  );
};

export default Grid;
