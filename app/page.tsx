import SmoothScrollProvider from "./components/SmoothScrollProvider";
import Loader from "./components/Loader";
import Hero from "./components/Hero";
import About from "./components/About";
import Faculty from "./components/Faculty";
import Newsletter from "./components/Newsletter";

export default function Home() {
  return (
    <>
      <Loader />
      <SmoothScrollProvider>
        <main id="main">
          <Hero />
          <About />
          <Faculty />
          <Newsletter />
        </main>
      </SmoothScrollProvider>
    </>
  );
}
