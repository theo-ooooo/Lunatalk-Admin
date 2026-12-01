export interface LoginRequest {
  username: string
  password: string
}

export interface AuthLoginResponse {
  accessToken: string
  refreshToken: string
}
