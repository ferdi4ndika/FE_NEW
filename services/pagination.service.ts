export interface PaginatedResponse<T> {
  data: T[];
  pageNumber: number;
  totalPages: number;
  totalCount: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

// /**
//  * Generic function to fetch paginated and searchable data from any API
//  * @param endpoint API endpoint, e.g., '/api/Setting'
//  * @param pageNumber current page
//  * @param pageSize number of items per page
//  * @param search optional search string
//  */
// export async function fetchPaginatedData<T>(
//   endpoint: string,
//   pageNumber: number = 1,
//   pageSize: number = 10,
//   search: string = ""
// ): Promise<PaginatedResponse<T>> {
//   const params = new URLSearchParams({
//     PageNumber: pageNumber.toString(),
//     PageSize: pageSize.toString(),
//     SearchTerm: search,
//   });

//   const res = await fetch(`${endpoint}?${params.toString()}`);
//   if (!res.ok) throw new Error(`Failed to fetch from ${endpoint}`);

//   const data: PaginatedResponse<T> = await res.json();
//   return data;
// }
