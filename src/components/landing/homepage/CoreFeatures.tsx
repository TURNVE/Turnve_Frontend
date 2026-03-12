import { FC, ReactNode } from "react";
import { FiMessageSquare, FiBarChart2 } from "react-icons/fi";
import { RxFileText } from "react-icons/rx";
import { BiFirstAid } from "react-icons/bi";
import { Button } from "../../ui/button";
import { Link } from "react-router-dom";

type Feature = {
  icon: ReactNode;
  title: string;
  description: string;
};

const CoreFeatures: FC = () => {
  const features: Feature[] = [
    {
      icon: <FiMessageSquare />,
      title: "AI Teacher",
      description:
        "Learn from an AI coach that adapts to your pace and provides personalized feedback on your project decisions.",
    },
    {
      icon: <FiBarChart2 />,
      title: "Practical Simulations",
      description:
        "Work through real-world scenarios from various industries to build practical experience that translates to the job market.",
    },
    {
      icon: <RxFileText />,
      title: "Automated Portfolio",
      description:
        "Every project you complete automatically builds your professional portfolio with metrics, achievements, and artifacts.",
    },
    {
      icon: <BiFirstAid />,
      title: "Smart Job Toolkit",
      description:
        "Access templates, interview prep, and customized resources to help you land your first (or next) role.",
    },
  ];

  return (
    <section className="bg-[#D9D9D9]" id="feature">
      <div className="max-w-7xl mx-auto md:px-8 py-10">
        <div className="text-center">
          <h1 className="mb-4 md:mb-10 font-bold text-3xl md:text-4xl">
            Core Features
          </h1>
        </div>

        <div className="grid md:grid-cols-2 gap-x-40 gap-y-4 p-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-start mb-8 bg-white shadow-md py-8 px-8 rounded-lg"
            >
              <div className="space-y-2">
                <h2 className="text-lg md:text-2xl font-bold flex items-center gap-2">
                  <span className="text-[#485d92] text-3xl">
                    {feature.icon}
                  </span>
                  {feature.title}
                </h2>

                <p className="text-medium md:text-lg text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pt-20 space-y-4">
          <p className="text-gray-500 text-medium md:text-lg">
            Built by early stage founders
          </p>

          <h2 className="text-lg md:text-2xl font-medium">
            Join 100+ others on the waitlist
          </h2>

          <Link to="/waitlist">
            <Button
              variant="secondary"
              className="bg-[#003399] cursor-pointer text-white font-semibold hover:bg-blue-800 mt-4"
            >
              Join the Waitlist
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CoreFeatures;
