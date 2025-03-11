import axios from "axios";
import { ServiceConfig } from "./ServiceConfig";

export interface ParamsType {
  page: number;
  limit: number;
  breed_id?: string;
  include_breeds?: boolean;
  sub_id?: string;
  order?: "ASC" | "DESC" | "RANDOM";
}

export class Service<T = unknown, R = unknown> extends ServiceConfig {
  private readonly _path: string;
  private _params: ParamsType = {
    page: 0,
    limit: 10
  };

  constructor(path: string) {
    super();
    this._path = path;
  }

  fetchEntities = async ({
    params = {},
    signal
  }: {
    params: Partial<ParamsType>;
    signal?: AbortSignal;
  }): Promise<T[]> => {
    try {
      const response = await this._api.get<T[]>(this._path, {
        params: { ...this._params, ...params },
        signal
      });
      return response.data;
    } catch (error) {
      if (axios.isCancel(error)) {
        console.warn("Request was cancelled: ", error.message);
        return [];
      } else {
        console.error(error);
        throw new Error(`Error fetching data:${(error as Error).message}`);
      }
    }
  };

  fetchEntityById = async ({
    params = {},
    signal
  }: {
    params: Partial<ParamsType>;
    signal?: AbortSignal;
  }): Promise<T> => {
    try {
      const response = await this._api.get<T>(this._path, {
        params: { ...this._params, ...params },
        signal
      });
      return response.data;
    } catch (error) {
      if (axios.isCancel(error)) {
        console.warn("Request was cancelled: ", error.message);
        return {} as T;
      } else {
        console.error(error);
        throw new Error(`Error fetching data:${(error as Error).message}`);
      }
    }
  };

  postEntity = async ({
    params,
    body,
    signal
  }: {
    params?: Partial<ParamsType>;
    body?: T;
    signal?: AbortSignal;
  }): Promise<R> => {
    try {
      const response = await this._api.post<R>(this._path, body, {
        params: { ...this._params, ...params },
        signal
      });
      return response.data;
    } catch (error) {
      if (axios.isCancel(error)) {
        console.warn("Request was cancelled: ", error.message);
        return {} as R;
      } else {
        console.error(error);
        throw new Error(`Error fetching data:${(error as Error).message}`);
      }
    }
  };

  deleteEntity = async ({
    signal
  }: {
    signal?: AbortSignal;
  }): Promise<void> => {
    try {
      await this._api.delete(this._path, {
        signal
      });
    } catch (error) {
      if (axios.isCancel(error)) {
        console.warn("Request was cancelled: ", error.message);
      } else {
        console.error(error);
        throw new Error(`Error fetching data:${(error as Error).message}`);
      }
    }
  };
}
