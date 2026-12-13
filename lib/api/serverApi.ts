import { api } from "./api";
import type { Note } from "@/types/note";
import type { User } from "@/types/user";
import { cookies } from "next/headers";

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
  const cookieStore = await cookies();

  const request = await api.get<FetchNotesResponse>("/notes", {
    params: {
      page: page,
      perPage: 12,
      search: search,
      ...(tag && tag !== "all" && { tag }),
    },
    headers: {
      Cookie: cookieStore.toString(),
    },
  });
  return request.data;
};

export const fetchNoteById = async (noteId: Note["id"]): Promise<Note> => {
  const cookieStore = await cookies();

  const { data } = await api.get<Note>(`/notes/${noteId}`, {
    headers: {
      Cookie: cookieStore.toString(),
    },
  });
  return data;
};
// lib/api/serverApi.ts

export const checkSession = async () => {
  // Дістаємо поточні cookie
  const cookieStore = await cookies();
  const res = await api.get("/auth/session", {
    headers: {
      // передаємо кукі далі
      Cookie: cookieStore.toString(),
    },
  });
  // Повертаємо повний респонс, щоб proxy мав доступ до нових cookie
  return res;
};

export const getMe = async (): Promise<User> => {
  const cookieStore = await cookies();
  const { data } = await api.get("/users/me", {
    headers: {
      Cookie: cookieStore.toString(),
    },
  });
  return data;
};
