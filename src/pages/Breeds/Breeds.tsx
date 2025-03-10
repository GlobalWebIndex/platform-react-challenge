import { useEffect, useState } from "react";
import { Breed, CatItem } from "../../types";
import { useNavigate } from "react-router-dom";
import CModal from "../../components/CModal";
import { connect } from 'react-redux';
import { RootState } from "../../redux/types";
import BreedList from "../../components/BreedList";
import { BreedsActionCreators } from "./ducks";
import BreedModal from "../../components/BreedModal";

const Breeds = (props: any) => {
  const navigate = useNavigate();

  //Get data from store
  const { data: { list = []} = {}, details = {} } = props;

  //Modal state
  const [open, setOpen] = useState(false);

  //Fetch all breeds
  useEffect(() => {
    props.fetchAllBreedsRequested();
  }, []);

  //Open modal if breed details exist
  useEffect(() => {
    if (Object.keys(details).length > 0) {
      setOpen(true);
    }
  }, [details]);

  //Fetch breed details for a specific id
  const handleClick = (breed: Breed) => {
    props.fetchSelectedBreedDetails(breed.id);
    navigate(`/breeds/?id=${breed.id}`, { replace: true });
  };

  //Handle close modal and reset store from breed details and related cats
  const handleCloseModal = () => {
    setOpen(false);
    navigate("/breeds", { replace: true });
    props.resetApiData("breedDetails");
    props.resetApiData("relatedCats");
  };



  return (
    <div className="container py-5">
      <div className="mb-5">
        <div className="text-center mb-4">
          <h1 className="display-5 fw-bold">Breeds list</h1>
          <p className="text-muted mx-auto" style={{ maxWidth: '550px' }}>
            Explore different cat breeds and their characteristics. Click on a breed to see more images.
          </p>
        </div>

        <BreedList
          breeds={list}
          onBreedClick={handleClick}
        />

        <BreedModal
          breedDetails={details}
          open={open}
          setOpen={handleCloseModal}       />
      </div>
    </div>
  );
};

const mapDispatchToProps: any = (dispatch: any) => {
  return {
    fetchAllBreedsRequested: () => dispatch(BreedsActionCreators.fetchAllBreedsRequested()),
    fetchSelectedBreedDetails: (breedId: string) => dispatch(BreedsActionCreators.fetchSelectedBreedDetailsRequested(breedId)),
    resetApiData: (slice: string) => dispatch(BreedsActionCreators.resetApiData(slice))
  };
};

export const mapStateToProps = (state: RootState) => {
  return {
    data: state.data?.breeds?.list,
    details: state?.data?.breeds?.details
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Breeds);