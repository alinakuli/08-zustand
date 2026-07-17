"use client";

import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { fetchNoteById } from "@/lib/api";
import css from "./NotePreview.module.css"
import Modal from "@/components/Modal/Modal";

export default function NotePreviewClient() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const handleClose = () => router.back();
    
    const { data: note, isLoading, error } = useQuery({
  queryKey: ["note", id],
  queryFn: () => fetchNoteById(id),
  refetchOnMount: false,
    });
    
    if (isLoading) return <p>Loading, please wait...</p>;
  if (error) throw error;
  if (!note) return <p>Note not found.</p>;
    
    const formattedDate = note.updatedAt
    ? `Updated at: ${note.updatedAt}`
        : `Created at: ${note.createdAt}`;

  return (
    <Modal onClose={handleClose}>
    <main className={css.main}>	
    <div className={css.container}>
        <div className={css.item}>
          <div className={css.header}>
            <h2>{note.title}</h2>
          </div>
          <p className={css.tag}>{note.tag}</p>
          <p className={css.content}>{note.content}</p>
                  <p className={css.date}>{formattedDate}</p>
        </div>
    </div>
      </main>
      </Modal>
  );
}