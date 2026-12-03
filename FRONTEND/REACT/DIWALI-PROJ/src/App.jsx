import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MyDay from "./components/MyDay";
import Memories from "./components/Memories";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MyDay />
        <Memories />
      </main>
      <Footer />
    </>
  );
}

export default App;
