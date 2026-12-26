import {BrowserRouter,Navigate,Route,Routes} from "react-router-dom";
import {AuthProvider,useAuth} from "./auth/AuthContext";
import Protected from "./components/Protected";
import PortalLayout from "./layouts/PortalLayout";
import Login from "./pages/Login";
import Astrologers from "./pages/admin/Astrologers";
import AdminOverview from "./pages/admin/Overview";
import AdminAppointments from "./pages/admin/Appointments";
import AdminUsers from "./pages/admin/Users";
import AstrologerOverview from "./pages/astrologer/Overview";
import AstrologerAppointments from "./pages/astrologer/Appointments";
import AstrologerClients from "./pages/astrologer/Clients";
import AstrologerProfile from "./pages/astrologer/Profile";
import AdminProfile from "./pages/admin/Profile";
import AstrologerQuestions from "./pages/astrologer/Questions";
function HomeRedirect(){const {user,ready}=useAuth();if(!ready)return <div className="loading-screen">Loading…</div>;if(!user)return <Navigate to="/login" replace/>;return <Navigate to={user.role==="admin"?"/admin":"/astrologer"} replace/>;}
function AppRoutes(){return <Routes><Route path="/" element={<HomeRedirect/>}/><Route path="/login" element={<Login/>}/><Route path="/admin" element={<Protected role="admin"><PortalLayout role="admin"/></Protected>}><Route index element={<AdminOverview/>}/><Route path="appointments" element={<AdminAppointments/>}/><Route path="users" element={<AdminUsers/>}/><Route path="astrologers" element={<Astrologers/>}/><Route path="profile" element={<AdminProfile/>}/></Route><Route path="/astrologer" element={<Protected role="astrologer"><PortalLayout role="astrologer"/></Protected>}><Route index element={<AstrologerOverview/>}/><Route path="appointments" element={<AstrologerAppointments/>}/><Route path="clients" element={<AstrologerClients/>}/><Route path="questions" element={<AstrologerQuestions/>}/><Route path="profile" element={<AstrologerProfile/>}/></Route><Route path="*" element={<HomeRedirect/>}/></Routes>;}
export default function App(){return <BrowserRouter><AuthProvider><AppRoutes/></AuthProvider></BrowserRouter>;}
