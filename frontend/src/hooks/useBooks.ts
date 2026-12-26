import { useEffect, useState } from "react";
import { bookApi } from "../services/services.ts";
import type { Book } from "../types/api.ts";
import { SAMPLE_BOOKS } from "../data/sampleBooks.ts";

/** Books from the backend. If the list is empty or the server is down, the sample books show instead. */
export function useBooks() {
  const [books, setBooks] = useState<Book[]>(SAMPLE_BOOKS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    bookApi
      .list()
      .then((list) => {
        if (list.length) setBooks([...list].sort((a, b) => Number(a._id) - Number(b._id)));
      })
      .catch(() => undefined)
      .finally(() => setLoading(false));
  }, []);

  return { books, loading };
}
