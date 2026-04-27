import FeatureBento from "./components/FeatureBento";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Products from "./components/Products/Products";
import TopNavBar from "./components/TopNavBar/TopNavBar";

const App = () => {
  return (
    <div className="min-h-screen bg-background text-on-background">
      <TopNavBar />
      <main className="pt-20">
        <Hero />
        <Products />
        <FeatureBento />
      </main>
      <Footer />
    </div>
  );
};

export default App;
