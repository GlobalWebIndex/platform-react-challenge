import type { PaginationData } from "~/types";
import { isSafePositiveInteger } from "~/utils";

export function buildSearchParams(
  ret: string[],
  params: {
    limit?: number;
    page?: number;
  }
) {
  if (isSafePositiveInteger(params.limit)) {
    ret.push(`limit=${params.limit}`);
  }

  if (isSafePositiveInteger(params.page)) {
    ret.push(`page=${params.page}`);
  }

  return 0 === ret.length ? "" : `?${ret.join("&")}`;
}

export function extractPaginationData(response: Response) {
  const count = Number(response.headers.get("pagination-count"));
  const current = Number(response.headers.get("pagination-page"));
  const limit = Number(response.headers.get("pagination-limit"));
  const last = Math.ceil(count / limit) - 1;
  const ret: PaginationData = { count, page: { current, last, limit } };
  return ret;
}
