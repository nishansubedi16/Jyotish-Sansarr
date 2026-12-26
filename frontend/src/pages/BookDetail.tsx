import { useCallback, useState } from "react";
import { Link, useParams } from "react-router-dom";
import CartToast from "../components/common/CartToast.tsx";
import { authorLine } from "../data/astrologers.ts";
import { useCart } from "../store/CartContext.tsx";
import { usePrefs } from "../store/PrefsContext.tsx";
import { useUI } from "../store/UIContext.tsx";
import { useBooks } from "../hooks/useBooks.ts";
import { rs } from "../utils/format.ts";
import NotFound from "./NotFound.tsx";

/** One book: cover, title, author, price, description and Add to cart */
export default function BookDetail() {
  const { id } = useParams();
  const { lang, t } = usePrefs();
  const { books, loading } = useBooks();
  const { add } = useCart();
  const { openModal } = useUI();
  const [added, setAdded] = useState("");
  const closeToast = useCallback(() => setAdded(""), []);
  const book = books.find((b) => b._id === id);

  if (!book) return loading ? <section id="book-detail-page" /> : <NotFound />;

  return (
    <section id="book-detail-page">
      <Link className="detail-back" to="/books">← {t("All books", "सबै पुस्तकहरू")}</Link>
      {added && <CartToast message={added} onClose={closeToast} />}

      <article className="book-detail-card">
        <div className="book-detail-cover">📖</div>
        <div className="book-detail-info">
          <h2>{book.title[lang]}</h2>
          <div className="card-meta">{authorLine(book.author)[lang]}</div>
          <b className="book-detail-price">{t(rs(book.price, "en"), rs(book.price, "ne"))}</b>
          <button
            className="btn btn-primary"
            onClick={() =>
              openModal("addToCart", {
                book,
                onConfirm: () => {
                  add(book);
                  setAdded(lang === "en" ? "Added “" + book.title.en + "” to your cart." : "“" + book.title.ne + "” कार्टमा राखियो।");
                },
              })
            }
          >
            {t("Add to cart", "कार्टमा राख्नुहोस्")}
          </button>
        </div>
      </article>

      <div className="detail-tabs"><button className="is-active">{t("About this book", "यो पुस्तकको बारेमा")}</button></div>
      <div className="detail-panel">
        <p>{book.description[lang]}</p>
      </div>
    </section>
  );
}
