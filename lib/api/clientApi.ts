import type { CreateNoteType, Note } from "@/types/note";
import { api } from "./api";
import type { User } from "@/types/user";

const myKey = process.env.NEXT_PUBLIC_NOTEHUB_TOKEN;

interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}
interface fetchNotesProps {
  // search?: string;
  page: number;
  search: string;
  tag?: string;
}

export const fetchNotes = async ({
  page,
  search,
  tag,
}: fetchNotesProps): Promise<FetchNotesResponse> => {
  const request = await api.get<FetchNotesResponse>("/notes", {
    params: {
      page: page,
      perPage: 12,
      search: search,
      ...(tag && tag !== "all" && { tag }),
    },
    headers: {
      Authorization: `Bearer ${myKey}`,
    },
  });
  return request.data;
};

export const createNote = async (payload: CreateNoteType): Promise<Note> => {
  const { data } = await api.post<Note>("/notes", payload, {
    headers: {
      Authorization: `Bearer ${myKey}`,
    },
  });
  return data;
};

export const deleteNote = async (noteId: Note["id"]): Promise<Note> => {
  const { data } = await api.delete<Note>(`/notes/${noteId}`, {
    headers: {
      Authorization: `Bearer ${myKey}`,
    },
  });
  return data;
};

export const fetchNoteById = async (noteId: Note["id"]): Promise<Note> => {
  const { data } = await api.get<Note>(`/notes/${noteId}`, {
    headers: {
      Authorization: `Bearer ${myKey}`,
    },
  });
  return data;
};
interface RegisterRequest {
  email: string;
  password: string;
}
export const register = async (credentials: RegisterRequest): Promise<User> => {
  const { data } = await api.post<User>("/auth/register", credentials);

  return data;
};

interface LoginRequest {
  email: string;
  password: string;
}

export async function login(credentials: LoginRequest) {
  const { data } = await api.post<User>("/auth/login", credentials);
  return data;
}

export async function checkSession(): Promise<boolean> {
  const { data } = await api.get<{ success: boolean }>("/auth/session");
  return data.success;
}

export async function getMe(): Promise<User> {
  const { data } = await api.get<User>("/users/me");
  return data;
}
export async function logout(): Promise<void> {
  await api.post<{ message: string }>("/auth/logout");
}

export async function updateMe(username: string): Promise<User> {
  const { data } = await api.patch<User>("/users/me", {
    username,
  });
  return data;
}
