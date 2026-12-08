import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { Benefits } from "../components/Benefits";
import { FeaturedPlaces } from "../components/FeaturedPlaces";
import { CTA } from "../components/CTA";
import { Footer } from "../components/Footer";

export default function Page() {
  return (
    <>
      <Header />
      <Hero />
      <Benefits />
      <FeaturedPlaces />
      <CTA />
      <Footer />
    </>
  );
}