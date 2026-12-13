import { fetchNotes } from "@/lib/api/serverApi";
import NotesClient from "./Notes.client";
import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";
import { Metadata } from "next";

interface NotesProps {
  params: Promise<{ slug: string[] }>;
}
export async function generateMetadata({
  params,
}: NotesProps): Promise<Metadata> {
  const { slug } = await params;
  const tag = slug[0];
  return {
    title: `Note: ${tag}`,
    description: `${tag}`,
    openGraph: {
      title: `Note: ${tag}`,
      description: `${tag}`,
      url: `https://08-zustand-rho-dun-49.vercel.app/notes/filter/${tag}`,
      siteName: "NoteHub",
      images: [
        {
          url: "https://ac.goit.global/fullstack/react/og-meta.jpg",

          width: 1200,
          height: 630,
          alt: tag,
        },
      ],
      type: "article",
    },
  };
}
async function Notes({ params }: NotesProps) {
  const { slug } = await params;
  const tag = slug[0];
  const queryClient = new QueryClient();
  const response = await queryClient.prefetchQuery({
    queryKey: ["notes", 1, "", tag],
    queryFn: () =>
      fetchNotes({ page: 1, search: "", tag: tag === "all" ? undefined : tag }),
  });
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient tag={tag} />
    </HydrationBoundary>
  );
}

export default Notes;
