import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ArrowBigRight, Building2Icon, HandCoinsIcon } from "lucide-react";
import { BsBank } from "react-icons/bs";
import { motion } from "framer-motion";

const ServicesPage = () => {
  return (
    <main className="flex flex-col min-h-[100vh]">
      <section
        className="relative w-full h-[60vh] md:h-[80vh] py-12 md:py-24 lg:py-32"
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
              <h1 className="text-4xl font-bold tracking-tighter text-white sm:text-4xl md:text-5xl lg:text-6xl/none">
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

      <section className="w-full px-4 py-8 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-900">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center md:pb-12">
            <h1 className="text-center pb-4 font-bold">We Provide</h1>
            <div className="inline-block h-[2px] w-40 bg-foreground"></div>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="bg-white rounded-lg shadow-lg p-6 space-y-4 dark:bg-gray-950">
              <div className="flex items-center gap-4">
                <HandCoinsIcon className="h-8 w-8 text-[#ec4949] dark:text-emerald-500" />
                <h3 className="text-xl font-semibold">
                  Payday/Emergency Loans
                </h3>
              </div>
              <p className="text-gray-500 dark:text-gray-400">
                Secure quick financing for urgent needs with our payday and
                emergency loan options. These loans are designed to help you
                cover unexpected expenses without the need for collateral.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 font-bold cursor-pointer animate-bounce">
                  <ArrowBigRight className="text-[#ec4949] dark:text-emerald-500" />
                  No collateral
                </li>
                <li className="flex items-center gap-2 font-bold cursor-pointer animate-bounce">
                  <ArrowBigRight className="text-[#ec4949] dark:text-emerald-500" />
                  Easy access to funds
                </li>
                <li className="flex items-center gap-2 font-bold cursor-pointer animate-bounce">
                  <ArrowBigRight className="text-[#ec4949] dark:text-emerald-500" />
                  Quick approval process
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 space-y-4 dark:bg-gray-950">
              <div className="flex items-center gap-4">
                <Building2Icon className="h-8 w-8 text-[#ec4949] dark:text-emerald-500" />
                <h3 className="text-xl font-semibold">Asset Finance Loans</h3>
              </div>
              <p className="text-gray-500 dark:text-gray-400">
                Designed to provide customers with the ability to own household
                appliances and equipment by spreading payments over a period.
                Asset finance loans offer flexible terms to make owning your
                desired assets more affordable.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 font-bold cursor-pointer animate-bounce">
                  <ArrowBigRight className="text-[#ec4949] dark:text-emerald-500" />
                  Flexible payment options
                </li>
                <li className="flex items-center gap-2 font-bold cursor-pointer animate-bounce">
                  <ArrowBigRight className="text-[#ec4949] dark:text-emerald-500" />
                  Quick turnaround time
                </li>
                <li className="flex items-center gap-2 font-bold cursor-pointer animate-bounce">
                  <ArrowBigRight className="text-[#ec4949] dark:text-emerald-500" />
                  No hidden charges
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 space-y-4 dark:bg-gray-950">
              <div className="flex items-center gap-4">
                <BsBank className="h-8 w-8 text-[#ec4949] dark:text-emerald-500" />
                <h3 className="text-xl font-semibold">SME Loans</h3>
              </div>
              <p className="text-gray-500 dark:text-gray-400">
                Designed to assist small businesses in growing their operations
                with minimum financial stress. Our SME loans are based on the
                stability and volume of your transactions, offering competitive
                pricing and flexible terms.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 font-bold cursor-pointer animate-bounce">
                  <ArrowBigRight className="text-[#ec4949] dark:text-emerald-500" />
                  Competitive pricing
                </li>
                <li className="flex items-center gap-2 font-bold cursor-pointer animate-bounce">
                  <ArrowBigRight className="text-[#ec4949] dark:text-emerald-500" />
                  Easy and convenient
                </li>
                <li className="flex items-center gap-2 font-bold cursor-pointer animate-bounce">
                  <ArrowBigRight className="text-[#ec4949] dark:text-emerald-500" />
                  Tailored to your business needs
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full px-4 py-12 md:py-24 lg:py-32 bg-white dark:bg-gray-900">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-xl md:text-3xl">
              Why Choose SharpCredit?
            </h2>
            <p className="max-w-[900px] mx-auto text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400 md:pb-8">
              SharpCredit is committed to providing exceptional loan services
              with a focus on customer satisfaction. Here{"'"}s why you should
              choose us for your financial needs:
            </p>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mt-8">
              <div className="bg-gray-100 rounded-lg shadow-lg p-6 space-y-4 dark:bg-gray-950">
                <h3 className="text-xl font-semibold">
                  Fast and Easy Application
                </h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Our streamlined application process ensures quick approval and
                  disbursement of funds, helping you get the financial support
                  you need promptly.
                </p>
              </div>
              <div className="bg-gray-100 rounded-lg shadow-lg p-6 space-y-4 dark:bg-gray-950">
                <h3 className="text-xl font-semibold">Competitive Rates</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  We offer some of the most competitive interest rates in the
                  industry, making our loans affordable and cost-effective.
                </p>
              </div>
              <div className="bg-gray-100 rounded-lg shadow-lg p-6 space-y-4 dark:bg-gray-950">
                <h3 className="text-xl font-semibold">Flexible Terms</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Our loans come with flexible terms and conditions that can be
                  tailored to fit your specific financial situation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ServicesPage;
