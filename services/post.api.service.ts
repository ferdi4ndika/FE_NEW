export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
}

export class ApiService<T> {
  endpoint: string;

  constructor(endpoint: string) {
    this.endpoint = endpoint;
  }}



export async function postApi<T>(
  endpoint: string,
  body: Partial<T>
): Promise<ApiResponse<T>> {
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || "Failed to create data");
    }

    const data: ApiResponse<T> = await res.json();
    return data;
  } catch (err: any) {
    console.error(err);
    return {
      success: false,
      message: err.message || "Error creating data",
    };
  }
}


  export async function putApi<T>(
  endpoint: string,
  body: Partial<T>
): Promise<ApiResponse<T>> {
  try {
    const res = await fetch(endpoint, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error("Failed to update data");
    return await res.json();
  } catch (err: any) {
    console.error(err);
    return { success: false, message: err.message };
  }}

  export async function deleteApi(endpoint: string): Promise<ApiResponse<any>> {
  try {
    const res = await fetch(endpoint, { method: "DELETE" });
    if (!res.ok) throw new Error("Failed to delete data");
    return await res.json();
  } catch (err: any) {
    console.error(err);
    return { success: false, message: err.message };
  }
}