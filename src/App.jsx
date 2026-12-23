import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { HorizontalRule } from "./components/HorizontalRule";
import { Testimonials } from "./components/Testimonials";
import { WhyChooseUs } from "./components/WhyChooseUs";

function App() {
  return (
    <>
      <Header />
      <Hero />
      <HorizontalRule />
      <WhyChooseUs />
      <HorizontalRule />
      <Testimonials />
    </>
  );
}

export default App;
