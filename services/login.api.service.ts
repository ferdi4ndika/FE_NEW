// services/auth.service.ts

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

export async function login(
  payload: LoginRequest,
): Promise<LoginResponse> {

  const response = await fetch(
    'http://localhost:5000/api/Users/login',
    {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: payload.username,
        password: payload.password,
        twoFactorCode: "string",
        twoFactorRecoveryCode: "string",
      }),
    }
  );

  const data = await response.json();

  console.log("STATUS:", response.status);
  console.log("RESPONSE:", data);

  if (!response.ok) {
    throw new Error(data.message || 'Login gagal');
  }

  return data;
}