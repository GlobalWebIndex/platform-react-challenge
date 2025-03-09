import axios from "axios";

export class ServiceConfig {
  private readonly _url: string = "https://api.thecatapi.com/v1";
  private readonly _apiKey: string = import.meta.env.VITE_CAT_API_KEY || "";

  protected _api = axios.create({
    baseURL: this._url,
    headers: {
      "Content-Type": "application/json",
      "x-api-key": this._apiKey
    }
  });
}
