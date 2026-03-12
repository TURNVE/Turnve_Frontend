import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Image2 from "../../assets/images/learners.jpg";
import CohortNavbar from "@/components/landing/foundingcohortpage/CohortNavbar";

const FoundingCohort = () => {
  return (
    <div>
      <CohortNavbar />
      {/* Hero section */}
      <section className="relative mt-8 flex items-center overflow-hidden bg-accent py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-4 px-6 md:grid-cols-2">
            {/* Text content */}
            <div className="space-y-4">
              <h4 className="text-[#4B5563] gap-2 font-semibold flex items-center">
                April Cohort{" "}
                <div className="bg-[#0A142F] rounded-full w-1 h-1" />
                5 weeks <div className="bg-[#0A142F] rounded-full w-1 h-1" />
                40 seats
              </h4>
              <h1 className="text-5xl font-bold text-[#0A142F] leading-tight">
                Experience the job to land the job. <br /> Make it real
              </h1>
              <p className="text-[#4B5563] font-medium">
                5-weeks live product simulation bootcamp - April cohort
              </p>
              <p className="text-[#0A142F] font-medium">
                Build. Defend. Get Interviewed.
              </p>
              <Link to="/cohort">
                <Button
                  variant="secondary"
                  size="lg"
                  className="cursor-pointer bg-[#0A142F] text-white text-lg hover:bg-blue-950"
                >
                  Apply Now
                </Button>
              </Link>
            </div>

            {/* Images */}
            <div className="relative hidden md:block p-4 ">
              <div className=" w-[80%] h-100  flex items-center justify-center">
                <img src={Image2} alt="Image" className="rounded-lg h-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0A142F] flex item-center justify-center py-10">
        <div className="text-center text-white">
          <h1 className="text-4xl font-bold capitalize leading-tight">
            You've Learned. <br /> But have you practiced ?
          </h1>
          <p className="mt-5 leading-relaxed font-medium text-xl">
            No real deadlines. <br />
            No structured feedback. <br />
            No interview rehearsal. <br />
          </p>
          <div className="flex item-center justify-center mt-5">
            <div className="bg-[#D9D9D9] rounded-lg w-20 h-1"></div>
          </div>
          <h1 className="mt-8 font-bold text-2xl">TURNVE fixes that.</h1>
        </div>
      </section>

      <section className="bg-white px-15 space-x-4 py-10 flex justify-between">
        <div className=" space-y-2">
          <h1 className="text-[#0A142F] font-bold leading-relaxed capitalize text-3xl">
            The 5-week <br />
            simulation
          </h1>
          <p className="text-lg font-medium text-[#4B5563]">
            Operate inside a structured startup environment. <br /> Build real
            work under real supervision.
          </p>
          <h4 className="text-[#0A142F] capitalize gap-2 font-semibold flex items-center">
            April 2025 <div className="bg-[#0A142F] rounded-full w-1 h-1" />
            Live <div className="bg-[#0A142F] rounded-full w-1 h-1" />
            remote
          </h4>
        </div>
        <div className="bg-red-200 space-y-4">
          <div className="p-5 rounded-lg bg-[rgb(255,255,255)] shadow-lg ">
            <h3 className="text-[#0A142F] font-semibold text-lg">
              Product builder
            </h3>
            <p className="text-[#4B5563] text-[10px] font-medium ">Build and deploy a live mvp</p>
            <span className="">technical track</span>
          </div>
          <div className="">
            <h3 className="">Product Strategist</h3>
            <p className="">Write and defend a complete PRD</p>
            <span className="">product track</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FoundingCohort;
