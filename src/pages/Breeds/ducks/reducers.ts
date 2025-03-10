import { combineReducers } from 'redux';
import CONSTANTS from '../../../common/constants';

import ActionNames from './actionNames';
import { CatItem } from '../../../types';

const AllBreedsInitialState = {
  list: [],
  status: ''
};

function FetchAllBreeds(state = AllBreedsInitialState, action: any) {
  switch (action.type) {
    case ActionNames.FETCH_ALL_BREEDS_REQUESTED: {
      return {
        ...state,
        status: CONSTANTS.RESPONSE_STATUS.PENDING,
      }
    }

    case ActionNames.FETCH_ALL_BREEDS_SUCCEEDED: {
      return {
        list: [...state.list, ...action.payload.data],
        status: CONSTANTS.RESPONSE_STATUS.SUCCESS,
      };
    }

    case ActionNames.FETCH_ALL_BREEDS_FAILED: {
      return {
        ...action.payload.data,
        status: CONSTANTS.RESPONSE_STATUS.FAILURE,
      };
    }

    default:
      return state;
  }
}

function BreedDetailsReducer(
  state = {},
  action: any
) {
  switch (action.type) {
    case ActionNames.FETCH_SELECTED_BREED_DETAILS_REQUESTED: {
      return {
        ...state,
        status: CONSTANTS.RESPONSE_STATUS.PENDING,
      };
    }

    case ActionNames.FETCH_SELECTED_BREED_DETAILS_SUCCEEDED: {
      return {
        ...action.payload.data,
        status: CONSTANTS.RESPONSE_STATUS.SUCCESS,};
    }

    case ActionNames.FETCH_SELECTED_BREED_DETAILS_FAILED: {
      return {
        ...action.payload.data,
        status: CONSTANTS.RESPONSE_STATUS.FAILURE,
      };
    }

    case ActionNames.COMMON_API_RESET_DATA: {
      const slice = action.payload.slice;
      if (slice === 'breedDetails' || slice === 'all') {
        return {};
      }

      return state;
    }

    default:
      return state;
  }
}

const IRelatedCatsInitialState = {
  list: [],
  status: ''
};

function BreedRelatedCatsReducer(
  state = IRelatedCatsInitialState,
  action: any
) {
  switch (action.type) {
    case ActionNames.FETCH_RELATED_CATS_REQUESTED: {
      return {
        ...state,
        status: CONSTANTS.RESPONSE_STATUS.PENDING,
      };
    }

    case ActionNames.FETCH_RELATED_CATS_SUCCEEDED: {
      return {
        list: [...state.list, ...action.payload.data],
        status: CONSTANTS.RESPONSE_STATUS.SUCCESS,
      };
    }

    case ActionNames.FETCH_RELATED_CATS_FAILED: {
      return {
        ...action.payload.data,
        status: CONSTANTS.RESPONSE_STATUS.FAILURE,
      };
    }

    case ActionNames.COMMON_API_RESET_DATA: {
      const slice = action.payload.slice;
      if (slice === 'relatedCats' || slice === 'all') {
        return {
          list: [],
          status: '',
        };
      }

      return state;
    }

    default:
      return state;
  }
}

const BreedsReducer = combineReducers({
  list: FetchAllBreeds,
  details: BreedDetailsReducer,
  relatedCats: BreedRelatedCatsReducer
});

export default BreedsReducer;
