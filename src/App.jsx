import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import Home from "./pages/Home";
import PrivacyPolicy from "./pages/PrivacyPolicy";

const PRIVACY_PATH = "/politica-de-privacidade";

export default function App() {
  const isPrivacyPage = window.location.pathname === PRIVACY_PATH;

  return (
    <>
      <Header />
      <main>{isPrivacyPage ? <PrivacyPolicy /> : <Home />}</main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
