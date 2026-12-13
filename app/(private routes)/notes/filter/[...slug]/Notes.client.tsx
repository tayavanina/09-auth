"use client";
import { fetchNotes } from "@/lib/api/clientApi";
import { NoteList } from "@/components/NoteList/NoteList";
import Pagination from "@/components/Pagination/Pagination";
import css from "./Notes.module.css";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { SearchBox } from "@/components/SearchBox/SearchBox";
import { useDebouncedCallback } from "use-debounce";
import toast, { Toaster } from "react-hot-toast";
import Link from "next/link";
interface NotesClientProps {
  tag?: string;
}

function NotesClient({ tag }: NotesClientProps) {
  const [page, setPage] = useState<number>(1);
  const [search, setSearch] = useState<string>("");
  const { data, isLoading, isError, isSuccess } = useQuery({
    queryKey: ["notes", page, search, tag],
    queryFn: () => fetchNotes({ page, search, tag }),
    placeholderData: keepPreviousData,
  });

  const handleSearch = useDebouncedCallback((search: string) => {
    setPage(1);
    setSearch(search);
  }, 300);

  useEffect(() => {
    if (isSuccess && data?.notes.length === 0) {
      toast.error("No notes found for your request.", {
        duration: 4000,
        position: "top-right",
      });
    }
  }, [data, isSuccess]);

  return (
    <>
      <div className={css.app}>
        <header className={css.toolbar}>
          <SearchBox search={search} onSearch={handleSearch} />

          {data?.totalPages != undefined && data.totalPages > 1 && (
            <Pagination
              totalPages={data.totalPages}
              currentPage={page}
              onPageChange={setPage}
            />
          )}
          {/* <button className={css.button}>Create note +</button> */}
          <Link className={css.button} href="/notes/action/create">
            Create note +
          </Link>
        </header>

        <Toaster />
        {/* {isLoading && <Loader />} */}
        {/* {isError && <ErrorMessage />} */}

        {isSuccess && (
          <>
            {data?.notes !== undefined && data.notes.length > 0 && (
              <NoteList notes={data.notes} />
            )}
          </>
        )}
      </div>
    </>
  );
}

export default NotesClient;
