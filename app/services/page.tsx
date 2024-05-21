import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ArrowBigRight, Building2Icon, HandCoinsIcon } from "lucide-react";
import { BsBank } from "react-icons/bs";
import { motion } from "framer-motion";

const AboutUsPage = () => {
  return (
    <main className="flex flex-col min-h-[100vh]">
      <section
        className="relative w-full h-[80vh] py-12 md:py-24 lg:py-32"
        style={{
          backgroundImage: 'url("/assets/services.jpg")',
          backgroundRepeat: "no-repeat",
          backgroundSize: "1400px",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute z-30 inset-0 bg-black/70"></div>
        <div className="container flex justify-center items-center h-[50vh] px-4 md:px-6">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="relative z-50 space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl md:text-5xl lg:text-6xl/none">
                Services
              </h1>
              <p className="mx-auto max-w-[700px] text-gray-200 md:text-xl">
                Explore our wide range of loan options to find the perfect fit
                for your needs.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full h-[90vh] px-4 py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-900">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="bg-white rounded-lg shadow-lg p-6 space-y-4 dark:bg-gray-950">
              <div className="flex items-center gap-4">
                <HandCoinsIcon className="h-8 w-8 text-[#6366F1] dark:text-[#8B5CF6]" />
                <h3 className="text-xl font-semibold">
                  Payday/Emergency Loans
                </h3>
              </div>
              <p className="text-gray-500 dark:text-gray-400">
                Secure financing for your dream home with our competitive home
                loan options.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 font-bold cursor-pointer animate-bounce">
                  <ArrowBigRight className="text-[#6366F1] dark:text-[#8B5CF6]" />
                  No collateral
                </li>
                <li className="flex items-center gap-2 font-bold cursor-pointer animate-bounce">
                  <ArrowBigRight className="text-[#6366F1] dark:text-[#8B5CF6]" />
                  Easy access to funds
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 space-y-4 dark:bg-gray-950">
              <div className="flex items-center gap-4">
                <Building2Icon className="h-8 w-8 text-[#6366F1] dark:text-[#8B5CF6]" />
                <h3 className="text-xl font-semibold">Asset Finance Loans</h3>
              </div>
              <p className="text-gray-500 dark:text-gray-400">
                This is designed to provide customers with the ability to own
                household appliances and equipment by spreading payments over a
                period.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 font-bold cursor-pointer animate-bounce">
                  <ArrowBigRight className="text-[#6366F1] dark:text-[#8B5CF6]" />
                  Flexible payment options
                </li>
                <li className="flex items-center gap-2 font-bold cursor-pointer animate-bounce">
                  <ArrowBigRight className="text-[#6366F1] dark:text-[#8B5CF6]" />
                  Speed - quick turnaround time
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 space-y-4 dark:bg-gray-950">
              <div className="flex items-center gap-4">
                <BsBank className="h-8 w-8 text-[#6366F1] dark:text-[#8B5CF6]" />
                <h3 className="text-xl font-semibold">SME Loans</h3>
              </div>
              <p className="text-gray-500 dark:text-gray-400">
                This is to assist small businesses grow their business to the
                next level with minimum financial stress. Loans are based on
                stability and volume of transactions.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 font-bold cursor-pointer animate-bounce">
                  <ArrowBigRight className="text-[#6366F1] dark:text-[#8B5CF6]" />
                  Competitive pricing
                </li>
                <li className="flex items-center gap-2 font-bold cursor-pointer animate-bounce">
                  <ArrowBigRight className="text-[#6366F1] dark:text-[#8B5CF6]" />
                  Easy and convenient
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      ;
    </main>
  );
};

export default AboutUsPage;
