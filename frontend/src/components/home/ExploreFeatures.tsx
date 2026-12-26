import { useNavigate } from "react-router-dom";
import { BookOpen, CalendarDays, HeartHandshake, Sparkles, Star, Sun, ArrowUpRight, BookmarkCheck, MessageCircleQuestion } from "lucide-react";
import { useUI } from "../../store/UIContext.tsx";

const features = [
  { icon: Sun, title: "Daily Panchanga", text: "Explore tithi, nakshatra and auspicious timings for the day.", to: "/patro", tone: "saffron" },
  { icon: Sparkles, title: "Your Kundali", text: "Discover your birth chart and keep your important details together.", to: "/kundali", tone: "rose" },
  { icon: CalendarDays, title: "Personal Guidance", text: "Connect with an approved astrologer for a one-to-one consultation.", to: "/consultation", tone: "lavender" },
  { icon: BookOpen, title: "Astrology Library", text: "Browse books and learning resources rooted in Jyotish tradition.", to: "/books", tone: "sage" },
  { icon: BookmarkCheck, title: "Saved Kundalis", text: "Return to your saved birth charts and keep important details close.", to: "/account/kundalis", tone: "blue" },
  { icon: MessageCircleQuestion, title: "My Consultations", text: "Keep track of your bookings, questions and astrologer responses.", to: "/account/appointments", tone: "peach" },
];

export default function ExploreFeatures() {
  const navigate = useNavigate();
  const { requireAuth } = useUI();
  const openFeature = (to: string) => requireAuth(() => navigate(to));

  return <section className="home-explore">
    <div className="home-explore-heading"><span className="home-kicker"><Star size={14}/> YOUR JYOTISH COMPANION</span><h2>Explore the wisdom of Jyotish</h2><p>Meaningful tools and trusted guidance, all in one place.</p></div>
    <div className="home-feature-grid">{features.map(({icon:Icon,title,text,to,tone})=><a href={to} onClick={event=>{event.preventDefault();openFeature(to);}} className={`home-feature-card ${tone}`} key={title}><span className="home-feature-icon"><Icon size={23}/></span><span className="home-feature-title">{title}</span><span className="home-feature-text">{text}</span><span className="home-feature-link">Explore <ArrowUpRight size={15}/></span></a>)}</div>
    <div className="home-trust-strip"><div><strong>Tradition with care</strong><span>Thoughtful tools for everyday decisions</span></div><div><strong>Guidance you can trust</strong><span>Astrologers reviewed before approval</span></div><div><strong>Made for your journey</strong><span>Keep your Jyotish essentials together</span></div><HeartHandshake className="home-trust-icon" size={35}/></div>
  </section>;
}
