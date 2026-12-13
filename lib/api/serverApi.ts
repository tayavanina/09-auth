import { api } from "./api";
import type { Note } from "@/types/note";
import type { User } from "@/types/user";
import { cookies } from "next/headers";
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
  const request = await api.get<FetchNotesResponse>(
    "https://notehub-public.goit.study/api/notes",
    {
      params: {
        page: page,
        perPage: 12,
        search: search,
        ...(tag && tag !== "all" && { tag }),
      },
      headers: {
        Authorization: `Bearer ${myKey}`,
      },
    },
  );
  return request.data;
};

export const fetchNoteById = async (noteId: Note["id"]): Promise<Note> => {
  const { data } = await api.get<Note>(
    `https://notehub-public.goit.study/api/notes/${noteId}`,
    {
      headers: {
        Authorization: `Bearer ${myKey}`,
      },
    },
  );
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
