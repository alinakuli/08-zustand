import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import { fetchNotes } from '@/lib/api';
import Notes from './Notes.client';
import { Metadata } from 'next';

type Props = {
  params: Promise<{ slug: string[] }>;
};

type MetadataProps = Props;

export async function generateMetadata({ params }: MetadataProps): Promise<Metadata> {
  const { slug } = await params;
  const tag = slug[0] === 'all' ? undefined : slug[0];
  return {
    title: `Notes - ${tag || 'All Tags'}`,
    description: `Browse notes tagged with ${tag || 'all tags'}. Notehub allows you to view and filter notes based on specific tags for better organization.`,
    openGraph: {
      title: `Notes - ${tag || 'All Tags'}`,
      description: `Browse notes tagged with ${tag || 'all tags'}. Notehub allows you to view and filter notes based on specific tags for better organization.`,
      url: `https://08-zustand-kappa-gold.vercel.app/notes/filter/${tag || 'all'}`,
      images: [
        {
          url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
          width: 1200,
          height: 630,
          alt: "NoteHub",
        },
      ],
    },
  }
}

export default async function NotesPage({ params }: Props) {
  const queryClient = new QueryClient();
  const { slug } = await params;
  const tag = slug[0] === 'all' ? undefined : slug[0];

  await queryClient.prefetchQuery({
    queryKey: ['notes', '', 1, tag],
    queryFn: () => fetchNotes('', 1, tag),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Notes tag={tag} />
    </HydrationBoundary>
  );
}