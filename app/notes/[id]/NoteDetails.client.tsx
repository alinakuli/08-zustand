"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { fetchNoteById } from "@/lib/api";
import css from "@/app/notes/[id]/NoteDetails.module.css"

export default function NoteDetails() {
  const params = useParams();
    const id = params.id as string;
    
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
  );
}