export interface catsTypes {
  breeds?: Array<object>;
  height?: number;
  id?: string;
  url?: string;
  width?: number;
}

export interface CatDataTypes {
  url?: string;
  breeds?: Array<object>;
  id?: string;
  name?: string;
  description?: string;
}

export interface CatDetailsModalTypes {
  id?: string;
  data: CatDataTypes;
  open: boolean;
  handleClose: Function;
}

export interface CatDetailsModalTypes {
  data: CatDataTypes;
  open: boolean;
  handleClose: Function;
  favorite: Function;
  isFavorite: boolean;
}
