import axios from "axios";
import type { AxiosError } from "axios";

export type ApiError = AxiosError<{ error: string }>;
const baseURL = process.env.NEXT_PUBLIC_API_URL + "/api";

export const api = axios.create({
  baseURL: baseURL,
  withCredentials: true, // також додаємо цей параметр
});
