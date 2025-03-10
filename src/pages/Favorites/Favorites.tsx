import { useEffect, useState } from "react";
import Grid from "../../components/Homepage/Grid";
import { CatItem } from "../../types";
import { useNavigate } from "react-router-dom";
import CModal from "../../components/Homepage/CModal";
import { connect } from 'react-redux';
import { RootState } from "../../redux/types";
import { HomepageActionCreators } from "../Homepage/ducks";

const Favorites = (props: any) => {
  const navigate = useNavigate();

  //Get favorites from store
  const { favorites = [], details = {} } = props;

  //Modal state
  const [open, setOpen] = useState(false);

  //Open modal if cat details exist
  useEffect(() => {
    if (details) {
      setOpen(true);
    }
  }, [details]);

  //Fetch cat details for a specific cat
  const handleClick = (cat: CatItem) => {
    props.fetchSelectedCatDetails(cat.id);
    navigate(`/favorites/?id=${cat.id}`, { replace: true });
  };

  //Handle close modal and reset store from cat details
  const handleCloseModal = () => {
    setOpen(false);
    navigate("/favorites", { replace: true });
    props.resetApiData("catDetails");
  };

  return (
    <div className="container py-5">
      <div className="mb-5">
        <div className="text-center mb-4">
          <h1 className="display-5 fw-bold">My Favorites</h1>
          <p className="text-muted mx-auto" style={{ maxWidth: '550px' }}>
            Explore my favorite cat collection. Click on any image to see more details.
          </p>
        </div>

        <Grid
          cats={favorites}
          onCatClick={handleClick}
          showLoadMore={false}
        />

        <CModal
          catDetails={details}
          open={open}
          setOpen={handleCloseModal}
        />
      </div>
    </div>
  );
};

const mapDispatchToProps: any = (dispatch: any) => {
  return {
    fetchSelectedCatDetails: (catId: string) => dispatch(HomepageActionCreators.fetchSelectedCatDetailsRequested(catId)),
    resetApiData: (slice: string) => dispatch(HomepageActionCreators.resetApiData(slice))
  };
};

export const mapStateToProps = (state: RootState) => {
  return {
    details: state?.data?.homepage?.catDetails!,
    favorites: state.data?.favorites?.cats
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Favorites);