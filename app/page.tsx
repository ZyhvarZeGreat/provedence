import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import FeaturedAssets from "./components/FeaturedAssets";
import FractionalOwnership from "./components/FractionalOwnership";
import Technology from "./components/Technology";
import UseCases from "./components/UseCases";
import CTA from "./components/CTA";
export default function Home() {
  return (
    <div className=" min-h-screen w-full flex-col items-center justify-center ">
      <Hero />
      <HowItWorks />
      <FeaturedAssets />
      <FractionalOwnership />
      <Technology />
      <UseCases />
      <CTA />
    </div>
  );
}
