import { Link } from "react-router-dom";
import Image1 from "../../../assets/images/HeroImage1.5.jpg";
import Image2 from "../../../assets/images/team-growth1.5.jpg";
import { Button } from "../../ui/button";

const HomeHero = () => {
  return (
    <section className="relative mt-12 flex items-center overflow-hidden bg-accent py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-4 px-6 py-6 md:grid-cols-2">
          {/* Text content */}
          <div className="space-y-4">
            <h1 className="text-3xl font-bold capitalize leading-tight md:text-5xl">
              Experience the job before you land it
            </h1>

            <p className="text-lg leading-relaxed text-muted-foreground">
              Break the experience barrier with hands-on simulations. Build your
              portfolio and land your dream job.
            </p>

            <div className="mt-10 flex flex-wrap gap-6">
              <Link to="/waitlist">
                <Button
                  variant="secondary"
                  size="lg"
                  className="cursor-pointer bg-[#003399] text-lg text-white hover:bg-blue-800"
                >
                  Join the waitlist
                </Button>
              </Link>

              {/* Anchor link → NOT react-router */}
              <a href="#about">
                <Button
                  variant="secondary"
                  size="lg"
                  className="cursor-pointer bg-blue-200 text-lg text-[#2A087A] hover:bg-blue-300"
                >
                  Learn more
                </Button>
              </a>
            </div>
          </div>

          {/* Images */}
          <div className="relative hidden md:block">
            <div
              className="absolute left-20 -top-48 z-10 h-72 w-72 rounded-lg bg-cover bg-no-repeat"
              style={{ backgroundImage: `url(${Image1})` }}
              aria-hidden
            />

            <div
              className="absolute left-60 -top-20 h-72 w-72 rounded-lg bg-cover bg-no-repeat"
              style={{ backgroundImage: `url(${Image2})` }}
              aria-hidden
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
