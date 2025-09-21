// utils/jwt.ts

import { jwtDecode } from "jwt-decode";

export interface DecodedToken {
  sub: string;       // username ou email selon ton backend
  role: string;      // ROLE_ADMIN, ROLE_USER...
  exp: number;       // expiration en timestamp
  iat?: number;      // issued at
}

export const decodeToken = (refreshToken: string): DecodedToken | null => {
  try {
    return jwtDecode<DecodedToken>(refreshToken);
  } catch (error) {
    console.error("Token invalide :", error);
    return null;
  }
};
