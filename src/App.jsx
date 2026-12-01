
import { LanguageProvider, useLanguage } from "./context/LanguageContext";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import "./App.css";

function AppContent() {
  const { language } = useLanguage();

  const direction = language === "fa" ? "rtl" : "ltr";

  return (
    <div lang={language} dir={direction}>
      <Header />

      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
