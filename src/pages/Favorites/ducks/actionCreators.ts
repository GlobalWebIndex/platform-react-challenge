import { CatItem } from '../../../types';
import ActionNames from './actionNames';

function toggleToFavoritesRequested(cat: CatItem) {
  return {
    type: ActionNames.TOOGLE_TO_FAVORITES_REQUESTED,
    payload: {
      data: {
        cat
      },
    },
  };
}

function toogleToFavoritesSucceeded(data:any) {
  return {
    type: ActionNames.TOOGLE_TO_FAVORITES_SUCCEEDED,
    payload: {data},
  };
}

function toogleToFavoritesFailed() {
  return {
    type: ActionNames.TOOGLE_TO_FAVORITES_FAILED,
    payload:  {},
  };
}

export default {
  toggleToFavoritesRequested,
  toogleToFavoritesSucceeded,
  toogleToFavoritesFailed,
};
