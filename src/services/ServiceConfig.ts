import axios from "axios";
import { getCatApiKey } from "../utils/helpers";

export class ServiceConfig {
  private readonly _url: string = "https://api.thecatapi.com/v1";
  private readonly _apiKey: string = getCatApiKey();

  protected _api = axios.create({
    baseURL: this._url,
    headers: {
      "Content-Type": "application/json",
      "x-api-key": this._apiKey
    }
  });
}
