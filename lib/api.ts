import axios from "axios";
import type { CreateNoteInput } from "@/types/note";
import Note from "@/types/note";

export type NoteListResponse = {
  notes: Note[];
  totalPages: number;
};

export type NotesQueryResult = NoteListResponse & {
  totalPages: number;
};

axios.defaults.baseURL = "https://notehub-public.goit.study/api";

export const fetchNotes = async (
  search: string,
  page: number,
  tag?: string,
): Promise<NotesQueryResult> => {
  const res = await axios.get<NoteListResponse>("/notes", {
    params: {
      search,
      page,
      perPage: 12,
      sortBy: "created",
      tag,
    },
    headers: {
      Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}`,
    },
  });

  return {
    ...res.data
  };
};


export async function createNote(note: CreateNoteInput): Promise<Note> {
  const res = await axios.post<Note>("/notes", note, {
    headers: {
      Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}`,
    },
  });
  return res.data;
}

export const fetchNoteById = async (id: string): Promise<Note> => {
  const res = await axios.get<Note>(`/notes/${id}`, {
    headers: {
      Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}`,
    }
  });
  return res.data;
};

export const deleteNote = async (id: string): Promise<Note> => {
  const res = await axios.delete(`/notes/${id}`, {
    headers: {
      Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}`,
    }
  });
  return res.data;
};