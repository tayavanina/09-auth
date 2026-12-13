import axios from "axios";
import type { CreateNoteType, Note } from "@/types/note";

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
  const request = await axios.get<FetchNotesResponse>(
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

export const createNote = async (payload: CreateNoteType): Promise<Note> => {
  const { data } = await axios.post<Note>(
    "https://notehub-public.goit.study/api/notes",
    payload,
    {
      headers: {
        Authorization: `Bearer ${myKey}`,
      },
    },
  );
  return data;
};

export const deleteNote = async (noteId: Note["id"]): Promise<Note> => {
  const { data } = await axios.delete<Note>(
    `https://notehub-public.goit.study/api/notes/${noteId}`,
    {
      headers: {
        Authorization: `Bearer ${myKey}`,
      },
    },
  );
  return data;
};

export const fetchNoteById = async (noteId: Note["id"]): Promise<Note> => {
  const { data } = await axios.get<Note>(
    `https://notehub-public.goit.study/api/notes/${noteId}`,
    {
      headers: {
        Authorization: `Bearer ${myKey}`,
      },
    },
  );
  return data;
};
