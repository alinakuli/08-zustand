'use client';

import toast, { Toaster } from 'react-hot-toast';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useDebouncedCallback } from 'use-debounce';

import SearchBox from '@/components/SearchBox/SearchBox';
import Pagination from '@/components/Pagination/Pagination';
import Modal from '@/components/Modal/Modal';
import NoteForm from '@/components/NoteForm/NoteForm';
import NoteList from '@/components/NoteList/NoteList';
import { fetchNotes } from '@/lib/api';

import css from './/NotesPage.module.css';

type Props = {
  tag?: string;
};

export default function Notes({ tag }: Props) {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data, isLoading, isError, isSuccess } = useQuery({
    queryKey: ['notes', search, page, tag],
    queryFn: () => fetchNotes(search, page, tag),
    placeholderData: keepPreviousData,
    refetchOnMount: false,
  });

  const updateSearchQuery = useDebouncedCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearch(e.target.value);
      setPage(1);
    },
    300
  );

  const notes = data?.notes ?? [];
  const totalPages = data?.totalPages ?? 0;

  useEffect(() => {
  if (isLoading) toast('Loading notes...', { id: 'notes-loading' });
}, [isLoading]);

useEffect(() => {
  if (isError) toast.error('Error fetching notes.', { id: 'notes-error' });
}, [isError]);

useEffect(() => {
  if (isSuccess && notes.length === 0) {
    toast('No notes found for your request.', { id: 'notes-empty' });
  }
}, [isSuccess, notes.length]);

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox onChange={updateSearchQuery} />

        {totalPages > 1 && (
          <Pagination
            pageCount={totalPages}
            pageRangeDisplayed={5}
            marginPagesDisplayed={1}
            onPageChange={({ selected }) => setPage(selected + 1)}
            forcePage={page - 1}
            containerClassName={css.pagination}
            activeClassName={css.active}
            nextLabel="→"
            previousLabel="←"
          />
        )}

        <button className={css.button} onClick={() => setIsModalOpen(true)}>
          Create note +
        </button>
      </header>

      {isModalOpen && (
  <Modal onClose={() => setIsModalOpen(false)}>
    <NoteForm onClose={() => setIsModalOpen(false)} />
  </Modal>
)}

      {notes.length > 0 && <NoteList notes={notes} />}

      <Toaster />
    </div>
  );
}