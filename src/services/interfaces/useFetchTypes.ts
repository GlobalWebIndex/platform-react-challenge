export interface FetchOptions {
  method: 'get' | 'post' | 'put' | 'delete';
  headers?: HeadersInit;
  body?: BodyInit;
  params?: object;
  stackData?: boolean;
  fetchOnLoad?: boolean;
  defaultValue?: any;
}
