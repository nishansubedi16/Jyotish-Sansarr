import { Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout.tsx";
import ProtectedRoute from "./components/common/ProtectedRoute.tsx";
import Books from "./pages/Books.tsx";
import About from "./pages/About.tsx";
import AstrologerDetail from "./pages/AstrologerDetail.tsx";
import BookDetail from "./pages/BookDetail.tsx";
import Cart from "./pages/Cart.tsx";
import Consultation from "./pages/Consultation.tsx";
import Contact from "./pages/Contact.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import Home from "./pages/Home.tsx";
import Kundali from "./pages/Kundali.tsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.tsx";
import NotFound from "./pages/NotFound.tsx";
import Patro from "./pages/Patro.tsx";
import Premium from "./pages/Premium.tsx";
import Orders from "./pages/account/Orders.tsx";
import SavedKundalis from "./pages/account/SavedKundalis.tsx";
import Appointments from "./pages/account/Appointments.tsx";
import Profile from "./pages/account/Profile.tsx";
import Questions from "./pages/account/Questions.tsx";
import AstrologerRegister from "./pages/AstrologerRegister.tsx";

/** Which URL shows which page */
export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/astrologer/register" element={<AstrologerRegister />} />
        <Route path="/kundali" element={<Kundali />} />
        <Route path="/patro" element={<Patro />} />
        <Route path="/premium" element={<Premium />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/books" element={<ProtectedRoute><Books /></ProtectedRoute>} />
        <Route path="/consultation" element={<ProtectedRoute><Consultation /></ProtectedRoute>} />
        <Route path="/consultation/:slug" element={<ProtectedRoute><AstrologerDetail /></ProtectedRoute>} />
        <Route path="/books/:id" element={<ProtectedRoute><BookDetail /></ProtectedRoute>} />
        <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/account/kundalis" element={<ProtectedRoute><SavedKundalis /></ProtectedRoute>} />
        <Route path="/account/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
        <Route path="/account/appointments" element={<ProtectedRoute><Appointments /></ProtectedRoute>} />
        <Route path="/account/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/account/questions" element={<ProtectedRoute><Questions /></ProtectedRoute>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
