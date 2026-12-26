import { useNavigate } from "react-router-dom";
import type { Book } from "../../types/api.ts";
import { authorLine } from "../../data/astrologers.ts";
import { usePrefs } from "../../store/PrefsContext.tsx";
import { rs } from "../../utils/format.ts";

/** One book. Pass onAdd to show the "Add to cart" button. */
export default function BookCard({ book, onAdd }: { book: Book; onAdd?: () => void }) {
  const { lang, t } = usePrefs();
  const navigate = useNavigate();
  // On the shop pages (onAdd given) the whole card opens the book's detail page
  const open = onAdd ? () => navigate(`/books/${book._id}`) : undefined;
  return (
    <article className={"book-card" + (open ? " is-clickable" : "")} onClick={open}>
      <div className="book-cover">📖</div>
      <div className="book-body">
        <h3>{book.title[lang]}</h3>
        <div className="card-meta">{authorLine(book.author)[lang]}</div>
        <p>{book.description[lang]}</p>
        <b className="book-price">{t(rs(book.price, "en"), rs(book.price, "ne"))}</b>
        {onAdd && <button className="btn btn-primary book-add" onClick={(e) => { e.stopPropagation(); onAdd(); }}>{t("Add to cart", "कार्टमा राख्नुहोस्")}</button>}
      </div>
    </article>
  );
}
