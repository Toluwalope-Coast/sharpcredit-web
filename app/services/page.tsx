"use client";

import { ArrowBigRight, Building2Icon, HandCoinsIcon } from "lucide-react";
import { BsBank } from "react-icons/bs";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const ServicesPage = () => {
  useEffect(() => {
    AOS.init({
      offset: 50, // offset (in px) from the original trigger point
      delay: 0, // values from 0 to 3000, with step 50ms
      duration: 500, // values from 0 to 3000, with step 50ms
      easing: "ease", // default easing for AOS animations
      once: true, // whether animation should happen only once - while scrolling down
      mirror: false, // whether elements should animate out while scrolling past them
      anchorPlacement: "top-bottom", // defines which position of the element regarding to window should trigger the animation
    });
  }, []);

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
          <div
            className="flex flex-col items-center justify-center md:pb-12"
            data-aos="fade-up"
          >
            <h1 className="text-center pb-4 font-bold">We Provide</h1>
            <div className="inline-block h-[2px] w-40 bg-foreground"></div>
          </div>
          <div
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
            data-aos="fade-up"
          >
            <div className="bg-white rounded-lg shadow-lg p-6 space-y-4 dark:bg-gray-950">
              <div className="flex items-center gap-4">
                <HandCoinsIcon className="h-8 w-8 text-[#ec4949] dark:text-emerald-500" />
                <h3 className="text-xl font-semibold">
                  Payday/Emergency Loans
                </h3>
              </div>
              <Image
                src="/assets/payday-loan.jpg"
                alt="Payday loan"
                width={500}
                height={300}
                className="rounded-md"
              />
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
              <Image
                src="/assets/asset-finance.jpg"
                alt="Asset finance"
                width={500}
                height={300}
                className="rounded-md"
              />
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
              <Image
                src="/assets/sme-loan.jpg"
                alt="SME loan"
                width={500}
                height={300}
                className="rounded-md"
              />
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
            <h2
              className="text-3xl font-bold tracking-tighter sm:text-xl md:text-3xl"
              data-aos="fade-up"
            >
              Why Choose SharpCredit?
            </h2>
            <p
              className="max-w-[900px] mx-auto text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400 md:pb-8"
              data-aos="fade-up"
            >
              SharpCredit is committed to providing exceptional loan services
              with a focus on customer satisfaction. Here{"'"}s why you should
              choose us for your financial needs:
            </p>
            <div
              className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mt-8"
              data-aos="fade-up"
            >
              <div className="bg-gray-100 flex flex-col items-center justify-between rounded-lg shadow-lg p-6 space-y-4 dark:bg-gray-950">
                <h3 className="text-xl font-semibold">
                  Fast and Easy Application
                </h3>
                <Image
                  src="/assets/fast-and-easy.png"
                  alt="Fast and easy application"
                  width={500}
                  height={300}
                  className="rounded-md max-h-[35vh] w-auto"
                />
                <p className="text-gray-500 dark:text-gray-400">
                  Our streamlined application process ensures quick approval and
                  disbursement of funds, helping you get the financial support
                  you need promptly.
                </p>
              </div>
              <div className="bg-gray-100 flex flex-col items-center justify-between rounded-lg shadow-lg p-6 space-y-4 dark:bg-gray-950">
                <h3 className="text-xl font-semibold">Competitive Rates</h3>
                <Image
                  src="/assets/flexible-rate.jpg"
                  alt="Competitive rates"
                  width={500}
                  height={300}
                  className="rounded-md max-h-[30vh] w-auto"
                />
                <p className="text-gray-500 dark:text-gray-400">
                  We offer some of the most competitive interest rates in the
                  industry, making our loans affordable and cost-effective.
                </p>
              </div>
              <div className="bg-gray-100 flex flex-col items-center justify-between rounded-lg shadow-lg p-6 space-y-4 dark:bg-gray-950">
                <h3 className="text-xl font-semibold">Flexible Terms</h3>
                <Image
                  src="/assets/flexible-terms.jpg"
                  alt="Flexible terms"
                  width={500}
                  height={300}
                  className="rounded-md max-h-[40vh] w-auto"
                />
                <p className="text-gray-500 dark:text-gray-400">
                  Our loans come with flexible terms and conditions that can be
                  tailored to fit your specific financial situation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full px-4 py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-900">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4">
            <h2
              className="text-3xl font-bold tracking-tighter sm:text-xl md:text-3xl"
              data-aos="fade-up"
            >
              Our Process
            </h2>
            <p
              className="max-w-[900px] mx-auto text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400 md:pb-8"
              data-aos="fade-up"
            >
              Our simple and straightforward process ensures that you get the
              financial assistance you need without any hassle.
            </p>
            <div
              className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mt-8"
              data-aos="fade-up"
            >
              <div className="bg-white flex flex-col items-center rounded-lg shadow-lg p-6 space-y-4 dark:bg-gray-950">
                <h3 className="text-xl font-semibold">
                  Step 1: Apply Online or USSD *347*43#
                </h3>
                <Image
                  src="/assets/phone-mockup.png"
                  alt="Apply online"
                  width={500}
                  height={300}
                  className="rounded-md h-[25vh] w-auto"
                />
                <p className="text-gray-500 dark:text-gray-400">
                  Fill out our online application form with your details and
                  loan requirements.
                </p>
              </div>
              <div className="bg-white flex flex-col items-center rounded-lg shadow-lg p-6 space-y-4 dark:bg-gray-950">
                <h3 className="text-xl font-semibold">Step 2: Get Approval</h3>
                <Image
                  src="/assets/approved.png"
                  alt="Get approval"
                  width={500}
                  height={300}
                  className="rounded-md h-[25vh] w-auto"
                />
                <p className="text-gray-500 dark:text-gray-400">
                  Our team will review your application and get back to you with
                  a decision promptly.
                </p>
              </div>
              <div className="bg-white flex flex-col items-center rounded-lg shadow-lg p-6 space-y-4 dark:bg-gray-950">
                <h3 className="text-xl font-semibold">Step 3: Receive Funds</h3>
                <Image
                  src="/assets/received-payment.png"
                  alt="Receive funds"
                  width={500}
                  height={300}
                  className="rounded-md h-[25vh] w-auto"
                />
                <p className="text-gray-500 dark:text-gray-400">
                  Once approved, the funds will be transferred to your account
                  quickly.
                </p>
              </div>
              <div className="bg-white flex flex-col items-center rounded-lg shadow-lg p-6 space-y-4 dark:bg-gray-950">
                <h3 className="text-xl font-semibold">Step 4: Repay</h3>
                <Image
                  src="/assets/repayment.png"
                  alt="Repayment"
                  width={500}
                  height={300}
                  className="rounded-md h-[25vh] w-auto"
                />
                <p className="text-gray-500 dark:text-gray-400">
                  Repay the loan in easy installments as per the agreed terms.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full px-4 py-12 md:py-24 lg:py-32 bg-white dark:bg-gray-900">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4">
            <h2
              className="text-3xl font-bold tracking-tighter sm:text-xl md:text-3xl"
              data-aos="fade-up"
            >
              Customer Support
            </h2>
            <p
              className="max-w-[900px] mx-auto text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400 md:pb-8"
              data-aos="fade-up"
            >
              Our dedicated customer support team is here to assist you with any
              queries or issues you may have.
            </p>
            <div
              className="grid gap-8 md:grid-cols-2 lg:grid-cols-2 mt-8"
              data-aos="fade-up"
            >
              <div className="bg-gray-100 flex flex-col items-center rounded-lg shadow-lg p-6 space-y-4 dark:bg-gray-950">
                <h3 className="text-xl font-semibold">24/7 Support</h3>
                <Image
                  src="/assets/customer-support.avif"
                  alt="Customer support"
                  width={500}
                  height={300}
                  className="rounded-md h-[50vh] w-auto"
                />
                <p className="text-gray-500 dark:text-gray-400">
                  Reach out to us any time of the day for prompt assistance with
                  your loan-related queries.
                </p>
              </div>
              {/* <div className="bg-gray-100 flex flex-col items-center rounded-lg shadow-lg p-6 space-y-4 dark:bg-gray-950">
                <h3 className="text-xl font-semibold">Dedicated Managers</h3>
                <Image
                  src="/assets/dedicated-manager.jpg"
                  alt="Dedicated manager"
                  width={500}
                  height={300}
                  className="rounded-md h-[50vh] w-auto"
                />
                <p className="text-gray-500 dark:text-gray-400">
                  Get personalized service from our dedicated loan managers who
                  will guide you through the process.
                </p>
              </div> */}
              <div className="bg-gray-100 flex flex-col items-center rounded-lg shadow-lg p-6 space-y-4 dark:bg-gray-950">
                <h3 className="text-xl font-semibold">Multiple Channels</h3>
                <Image
                  src="/assets/social-media.png"
                  alt="Multiple channels"
                  width={500}
                  height={300}
                  className="rounded-md h-[50vh] w-auto"
                />
                <p className="text-gray-500 dark:text-gray-400">
                  Contact us through phone, email, or live chat for quick
                  responses to your inquiries.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full px-4 py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-900">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4">
            <h2
              className="text-3xl font-bold tracking-tighter sm:text-xl md:text-3xl"
              data-aos="fade-up"
            >
              Frequently Asked Questions (FAQs)
            </h2>
            <p
              className="max-w-[900px] mx-auto text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400 md:pb-8"
              data-aos="fade-up"
            >
              Find answers to common questions about our loan services.
            </p>
            <div
              className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mt-8 pb-8"
              data-aos="fade-up"
            >
              <div className="bg-white rounded-lg shadow-lg p-6 space-y-4 dark:bg-gray-950">
                <h3 className="text-xl font-semibold">How does it work?</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  SharpCredit works both on mobile USSD and our Website. Dial
                  (*347*780*50#) to apply or click here to apply.
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6 space-y-4 dark:bg-gray-950">
                <h3 className="text-xl font-semibold">
                  How much cash can I borrow?
                </h3>
                <p className="text-gray-500 dark:text-gray-400">
                  The minimum cash loan amount is ₦10,000 and the maximum cash
                  loan amount is ₦500,000.
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6 space-y-4 dark:bg-gray-950">
                <h3 className="text-xl font-semibold">Who is eligible?</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  A federal or state government worker whose salary is being
                  paid through Remita payment platform. Any private or corporate
                  employee of any organisations whose salary is being paid
                  through Remita payment platform.
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6 space-y-4 dark:bg-gray-950">
                <h3 className="text-xl font-semibold">
                  Do I need documents to apply?
                </h3>
                <p className="text-gray-500 dark:text-gray-400">
                  No documentation.
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6 space-y-4 dark:bg-gray-950">
                <h3 className="text-xl font-semibold">How do I apply?</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Apply on the website or *347*43#
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6 space-y-4 dark:bg-gray-950">
                <h3 className="text-xl font-semibold">
                  When will I get my cash?
                </h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Loan is instantly processed once application is done and
                  approved. Then your account is funded.
                </p>
              </div>
            </div>
            <Button
              className="bg bg-red-600 hover:bg-red-500 dark:bg-green-600 dark:hover:bg-green-500 text-white"
              data-aos="fade-up"
            >
              <Link href="/faq">More FAQs</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ServicesPage;
