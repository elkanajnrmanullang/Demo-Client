import "../styles/fonts.css";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Fleet } from "./components/Fleet";
import { Features } from "./components/Features";
import { Testimonials } from "./components/Testimonials";
import { HowToBook } from "./components/HowToBook";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div
      style={{
        fontFamily: "'Inter', sans-serif",
        overflowX: "hidden",
      }}
    >
      <Navbar />
      <Hero />
      <Fleet />
      <Features />
      <Testimonials />
      <HowToBook />
      <Footer />
    </div>
  );
}
