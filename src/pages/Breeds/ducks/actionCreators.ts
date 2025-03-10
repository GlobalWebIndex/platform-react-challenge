import ActionNames from './actionNames';

function fetchAllBreedsRequested() {
  return {
    type: ActionNames.FETCH_ALL_BREEDS_REQUESTED,
    payload: {
      data: {},
    },
  };
}

function fetchAllBreedsSucceeded(data:any) {
  return {
    type: ActionNames.FETCH_ALL_BREEDS_SUCCEEDED,
    payload: {data},
  };
}

function fetchAllBreedsFailed() {
  return {
    type: ActionNames.FETCH_ALL_BREEDS_FAILED,
    payload:  {},
  };
}

function fetchSelectedBreedDetailsRequested(breedId: string) {
  return {
    type: ActionNames.FETCH_SELECTED_BREED_DETAILS_REQUESTED,
    payload: {breedId},
  };
}

function fetchSelectedBreedDetailsSucceeded(data:any) {
  return {
    type: ActionNames.FETCH_SELECTED_BREED_DETAILS_SUCCEEDED,
    payload: {data},
  };
}

function fetchSelectedBreedDetailsFailed() {
  return {
    type: ActionNames.FETCH_SELECTED_BREED_DETAILS_FAILED,
    payload:  {},
  };
}

function fetchRelatedCatsRequested(breedId: string) {
  return {
    type: ActionNames.FETCH_RELATED_CATS_REQUESTED,
    payload: {breedId},
  };
}

function fetchRelatedCatsSucceeded(data:any) {
  return {
    type: ActionNames.FETCH_RELATED_CATS_SUCCEEDED,
    payload: {data},
  };
}

function fetchRelatedCatsFailed() {
  return {
    type: ActionNames.FETCH_RELATED_CATS_FAILED,
    payload:  {},
  };
}

function resetApiData(slice = 'all') {
  return {
    type: ActionNames.COMMON_API_RESET_DATA,
    payload: {
      slice,
    },
  };
}


export default {
  fetchAllBreedsRequested,
  fetchAllBreedsSucceeded,
  fetchAllBreedsFailed,

  fetchSelectedBreedDetailsRequested,
  fetchSelectedBreedDetailsSucceeded,
  fetchSelectedBreedDetailsFailed,

  fetchRelatedCatsRequested,
  fetchRelatedCatsSucceeded,
  fetchRelatedCatsFailed,

  resetApiData
};
