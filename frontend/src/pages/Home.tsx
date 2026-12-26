import { Navigate } from "react-router-dom";
import AstrologerList from "../components/home/AstrologerList.tsx";
import BooksPreview from "../components/home/BooksPreview.tsx";
import DonationBanner from "../components/home/DonationBanner.tsx";
import Hero from "../components/home/Hero.tsx";
import WhyChooseUs from "../components/home/WhyChooseUs.tsx";
import ExploreFeatures from "../components/home/ExploreFeatures.tsx";
import { useAuth } from "../store/AuthContext.tsx";

/** Landing page for visitors. Logged-in people go to their dashboard instead. */
export default function Home() {
  const { user, ready } = useAuth();
  if (ready && user) return <Navigate to="/dashboard" replace />;
  return (
    <>
      <Hero />
      <DonationBanner />
      <ExploreFeatures />
      <AstrologerList />
      <BooksPreview />
      <WhyChooseUs />
    </>
  );
}
