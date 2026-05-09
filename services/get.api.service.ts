// services/apiService.ts

export interface PaginatedResponse<T> {
  data: T[];
  pageNumber: number;
  totalPages: number;
  totalCount: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

interface GetApiOptions {
  pageNumber?: number;
  pageSize?: number;
  searchTerm?: string;
  fromDate?: string;
  toDate?: string;
}

// ======================
// 1️⃣ Get paginated data
// ======================
export async function getApi<T>(
  endpoint: string,
  options: GetApiOptions = {}
): Promise<PaginatedResponse<T>> {
  const { pageNumber = 1, pageSize = 10, searchTerm = "", fromDate, toDate } = options;

  try {
    const params = new URLSearchParams();
    
    if (fromDate) params.append("fromDate", fromDate);
    if (toDate) params.append("toDate", toDate);
    params.append("PageNumber", pageNumber.toString());
    params.append("PageSize", pageSize.toString());
    params.append("SearchTerm", searchTerm);

    const url = `${endpoint}?${params.toString()}`;
    console.log("Fetching URL:", url);

    const res = await fetch(url, { credentials: "include" });

    if (!res.ok) {
      const text = await res.text();
      console.error("Error response text:", text);
      throw new Error(`Failed to fetch data: ${res.status}`);
    }

    const data: PaginatedResponse<T> = await res.json();

    // Flatten jika API mengirim nested array
    if (Array.isArray(data.data) && Array.isArray(data.data[0])) {
      data.data = data.data.flat() as T[];
    }

    return data;
  } catch (err) {
    console.error("Fetch error:", err);
    return {
      data: [],
      pageNumber: 1,
      totalPages: 1,
      totalCount: 0,
      hasPreviousPage: false,
      hasNextPage: false,
    };
  }
}

// ======================
// 2️⃣ Get single object
// ======================
export async function getApiSingle<T>(endpoint: string): Promise<T | null> {
  try {
    const res = await fetch(endpoint, { credentials: "include" });
    if (!res.ok) {
      const text = await res.text();
      console.error("Error response text:", text);
      throw new Error(`Failed to fetch single object: ${res.status}`);
    }
    const data: T = await res.json();
    return data;
  } catch (err) {
    console.error("Fetch single error:", err);
    return null;
  }
}
export async function getApiNik<T>(
  endpoint: string,
  options: GetApiOptions = {}
): Promise<PaginatedResponse<T>> {
  const {
    pageNumber = 1,
    pageSize = 10,
    searchTerm = "",
    fromDate,
    toDate,
  } = options;

  try {
    const params = new URLSearchParams();

    const nikStorage = localStorage.getItem("nik"); // 👈 ambil dari storage

    if (nikStorage) params.append("nik", nikStorage); // 👈 kirim otomatis

    if (fromDate) params.append("fromDate", fromDate);
    if (toDate) params.append("toDate", toDate);

    params.append("PageNumber", pageNumber.toString());
    params.append("PageSize", pageSize.toString());
    params.append("SearchTerm", searchTerm);

    const url = `${endpoint}?${params.toString()}`;

    const res = await fetch(url, { credentials: "include" });

    if (!res.ok) {
      const text = await res.text();
      console.error("Error response text:", text);
      throw new Error(`Failed to fetch data: ${res.status}`);
    }

    const data: PaginatedResponse<T> = await res.json();

    if (Array.isArray(data.data) && Array.isArray(data.data[0])) {
      data.data = data.data.flat() as T[];
    }

    return data;
  } catch (err) {
    console.error("Fetch error:", err);
    return {
      data: [],
      pageNumber: 1,
      totalPages: 1,
      totalCount: 0,
      hasPreviousPage: false,
      hasNextPage: false,
    };
  }
}
// ======================
// 3️⃣ Get multiple objects without pagination
// ======================
export async function getApiList<T>(endpoint: string): Promise<T[]> {
  try {
    const res = await fetch(endpoint, { credentials: "include" });
    if (!res.ok) {
      const text = await res.text();
      console.error("Error response text:", text);
      throw new Error(`Failed to fetch list: ${res.status}`);
    }
    const data: T[] = await res.json();

    // Flatten jika nested array
    if (Array.isArray(data) && Array.isArray(data[0])) {
      return data.flat() as T[];
    }

    return data;
  } catch (err) {
    console.error("Fetch list error:", err);
    return [];
  }
}