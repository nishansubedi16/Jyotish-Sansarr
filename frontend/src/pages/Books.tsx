import { useCallback, useState } from "react";
import CartToast from "../components/common/CartToast.tsx";
import BookCard from "../components/home/BookCard.tsx";
import { useCart } from "../store/CartContext.tsx";
import { usePrefs } from "../store/PrefsContext.tsx";
import { useUI } from "../store/UIContext.tsx";
import { useBooks } from "../hooks/useBooks.ts";

/** All books, with Add to cart */
export default function Books() {
  const { t, lang } = usePrefs();
  const { books, loading } = useBooks();
  const { add } = useCart();
  const { openModal } = useUI();
  const [added, setAdded] = useState("");

  const closeToast = useCallback(() => setAdded(""), []);

  return (
    <section id="books-page">
      <h2>{t("Books on astrology", "ज्योतिषसम्बन्धी पुस्तकहरू")}</h2>
      <p className="section-subtitle">{t("Find something interesting to read.", "आफूलाई मन पर्ने पुस्तक छान्नुहोस्।")}</p>
      {added && <CartToast message={added} onClose={closeToast} />}
      {!loading && books.length === 0 && <p className="section-subtitle">{t("No books yet.", "अहिले कुनै पुस्तक छैन।")}</p>}
      <div className="book-grid">
        {books.map((b) => (
          <BookCard
            key={b._id}
            book={b}
            onAdd={() =>
              openModal("addToCart", {
                book: b,
                onConfirm: () => {
                  add(b);
                  setAdded(lang === "en" ? "Added “" + b.title.en + "” to your cart." : "“" + b.title.ne + "” कार्टमा राखियो।");
                },
              })
            }
          />
        ))}
      </div>
    </section>
  );
}
