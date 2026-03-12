import TradImage from "../../../assets/images/team-growth.jpeg";
import TradPath from "../../../assets/images/team-growth2.jpeg";

import { ImCross } from "react-icons/im";
import { FaCheck, FaRegCompass } from "react-icons/fa";
import { HiOutlineRocketLaunch } from "react-icons/hi2";
import { IoBookOutline } from "react-icons/io5";
import { LuFileCheck } from "react-icons/lu";
import { BiFirstAid } from "react-icons/bi";

const HowItWorks = () => {
  return (
    <section className="bg-[#485d92]">
      <div className="max-w-7xl mx-auto px-2 md:px-8 py-16">
        <h2 className="text-4xl font-bold text-center mb-4">How It Works</h2>

        <p className="text-medium md:text-2xl leading-tight text-center text-muted-foreground mb-12">
          You need experience to get hired, but you need to get hired to gain
          experience. TURNVE breaks the cycle by providing real world experience
          through interactive simulations.
        </p>

        <div className="grid md:grid-cols-2 mb-10 gap-10 md:gap-40">
          {/* Traditional Path */}
          <div>
            <div className="bg-white rounded-lg px-5 md:px-10 py-4 shadow-lg shadow-accent-foreground">
              <h3 className="font-medium text-2xl mb-4">Traditional Path</h3>

              <div
                className="h-72 bg-cover rounded-lg bg-no-repeat"
                style={{ backgroundImage: `url(${TradPath})` }}
              />

              <div className="space-y-4 mt-4 text-muted-foreground">
                <p className="flex items-center gap-2">
                  <ImCross className="text-red-600 text-lg" />
                  No practical experience
                </p>
                <p className="flex items-center gap-2">
                  <ImCross className="text-red-600 text-lg" />
                  No real-world projects
                </p>
                <p className="flex items-center gap-2">
                  <ImCross className="text-red-600 text-lg" />
                  Low hiring confidence
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center py-6 flex-col">
              <div className="bg-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl">
                <FaRegCompass className="text-gray-400 text-3xl" />
              </div>
              <p className="mt-1 text-2xl font-medium">Choose a role</p>
            </div>
          </div>

          {/* Our Solution */}
          <div>
            <div className="bg-white rounded-lg px-5 md:px-10 py-4 shadow-lg shadow-accent-foreground">
              <h3 className="font-medium text-2xl mb-4">Our Solution</h3>

              <div
                className="h-72 bg-center bg-no-repeat rounded-lg"
                style={{ backgroundImage: `url(${TradImage})` }}
              />

              <div className="space-y-4 mt-4 text-muted-foreground">
                <p className="flex items-center gap-2">
                  <FaCheck className="text-green-500 text-lg" />
                  Hands-on project simulations
                </p>
                <p className="flex items-center gap-2">
                  <FaCheck className="text-green-500 text-lg" />
                  Automated portfolio builder
                </p>
                <p className="flex items-center gap-2">
                  <FaCheck className="text-green-500 text-lg" />
                  Job-ready confidence
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center py-6 flex-col">
              <div className="bg-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl">
                <HiOutlineRocketLaunch className="text-gray-400 text-3xl" />
              </div>
              <p className="mt-1 text-2xl font-medium">
                Build proof & confidence
              </p>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="py-10">
          <div className="text-center">
            <h2 className="font-bold text-3xl md:text-4xl mb-3">
              Your 3 steps to a career
            </h2>
            <p className="text-lg md:text-2xl text-gray-300 mb-10">
              A clear path to break into a career and land your dream role
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              { icon: IoBookOutline, title: "Learn", step: 1 },
              { icon: LuFileCheck, title: "Build", step: 2 },
              { icon: BiFirstAid, title: "Hire", step: 3 },
            ].map(({ icon: Icon, title, step }) => (
              <div
                key={step}
                className="bg-white p-6 rounded-lg shadow-md relative text-center space-y-4"
              >
                <Icon className="text-[#003399] text-5xl mx-auto" />
                <h3 className="text-2xl font-bold">{title}</h3>
                <div className="bg-green-400 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-2xl absolute -top-5 -left-2">
                  {step}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
