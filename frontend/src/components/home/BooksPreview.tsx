import { useNavigate } from "react-router-dom";
import { useBooks } from "../../hooks/useBooks.ts";
import { usePrefs } from "../../store/PrefsContext.tsx";
import { useUI } from "../../store/UIContext.tsx";
import BookCard from "./BookCard.tsx";

/** First 3 books on the home page */
export default function BooksPreview() {
  const { t } = usePrefs();
  const { requireAuth } = useUI();
  const navigate = useNavigate();
  const { books } = useBooks();
  return (
    <section id="home-books-section">
      <h2>{t("Books by our astrologers", "हाम्रा ज्योतिषका पुस्तकहरू")}</h2>
      <p className="section-subtitle">{t("Read and learn at your own pace.", "आफ्नै गतिमा पढ्नुहोस् र सिक्नुहोस्।")}</p>
      <div className="book-grid">{books.slice(0, 3).map((b) => <BookCard key={b._id} book={b} />)}</div>
      <button className="btn" onClick={() => requireAuth(() => navigate("/books"))}>{t("View more books →", "थप पुस्तकहरू हेर्नुहोस् →")}</button>
    </section>
  );
}
