'use client';

import { useState } from 'react';
import css from './NoteForm.module.css';
import type { CreateNoteInput } from '../../types/note.ts';
import * as Yup from "yup";
import { createNote } from '@/lib/api';
import { useMutation, useQueryClient  } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useNoteDraftStore } from '@/lib/store/noteStore';

export default function NoteForm() {
  const router = useRouter();
  const handleCancel = () => router.push('/notes/filter/all');
  const { draft, setDraft, clearDraft } = useNoteDraftStore();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const queryClient = useQueryClient();


  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setDraft({
      ...draft,
      [event.target.name]: event.target.value,
    });
  };

  const Schema = Yup.object().shape({
    title: Yup.string()
      .min(3, "Title must be at least 3 characters")
      .max(50, "Title is too long")
      .required("Title is required"),
    content: Yup.string()
      .max(500, "Content is too long"),
    tag: Yup.string()
    .oneOf(
      ["Todo", "Work", "Personal", "Meeting", "Shopping"],
      "Invalid tag"
    )
    .required("Tag is required"),
  });

  

const { mutate } = useMutation({
    mutationFn: createNote,
  onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
      clearDraft();
      router.push('/notes/filter/all');
    },
});
  
  const handleSubmit = async (formData: FormData) => {
    const values = Object.fromEntries(formData) as CreateNoteInput;
    mutate(values);

    try {
      await Schema.validate(values, { abortEarly: false });
      setErrors({});
      mutate(values);
    } catch (err) {
      if (err instanceof Yup.ValidationError) {
        const fieldErrors: Record<string, string> = {};
        err.inner.forEach((e) => {
          if (e.path && !fieldErrors[e.path]) {
            fieldErrors[e.path] = e.message;
          }
        });
        setErrors(fieldErrors);
      }
    }
  };

  return (
    <form className={css.form} action={handleSubmit}>
  <div className={css.formGroup}>
    <label htmlFor="title">Title</label>
        <input id="title" type="text" name="title" className={css.input} defaultValue={draft?.title} onChange={handleChange} />
        {errors.title && <span className={css.error}>{errors.title}</span>}
  </div>

  <div className={css.formGroup}>
    <label htmlFor="content">Content</label>
    <textarea
      id="content"
      name="content"
      rows={8}
          className={css.textarea}
          defaultValue={draft?.content} onChange={handleChange}
        />
        {errors.content && <span className={css.error}>{errors.content}</span>}
  </div>

  <div className={css.formGroup}>
    <label htmlFor="tag">Tag</label>
    <select id="tag" name="tag" className={css.select} defaultValue={draft?.tag} onChange={handleChange}>
      <option value="Todo">Todo</option>
      <option value="Work">Work</option>
      <option value="Personal">Personal</option>
      <option value="Meeting">Meeting</option>
      <option value="Shopping">Shopping</option>
        </select>
        {errors.tag && <span className={css.error}>{errors.tag}</span>}
  </div>

  <div className={css.actions}>
    <button type="button" className={css.cancelButton} onClick={handleCancel}>
      Cancel
    </button>
    <button
            type="submit"
            className={css.submitButton}
    >
      Create note
    </button>
  </div>
      </form>
  );
}
