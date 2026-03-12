import CoreFeatures from "@/components/landing/homepage/CoreFeatures";
import HomeAbout from "@/components/landing/homepage/HomeAbout";
import HomeFooter from "@/components/landing/homepage/HomeFooter";
import HomeHero from "@/components/landing/homepage/HomeHero";
import HomeNavbar from "@/components/landing/homepage/HomeNavbar";
import HowItWorks from "@/components/landing/homepage/HowItWorks";

const Homepage = () => {
  return (
    <div>
      <HomeNavbar />
      <HomeHero />
      <HowItWorks />
      <HomeAbout />
      <CoreFeatures />
      <HomeFooter />
    </div>
  );
};

export default Homepage;
