"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { LocateIcon, Mail, MailboxIcon, PhoneIcon } from "lucide-react";
import { url } from "inspector";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const AboutUsPage = () => {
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
    <main className="flex flex-col min-h-[100vh] overflow-hidden">
      <section
        className="relative w-full h-[60vh] md:h-[80vh] py-12 md:py-24 lg:py-32"
        style={{
          backgroundImage: 'url("/assets/business-scene.jpg")',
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
                About Us
              </h1>
              <p className="mx-auto max-w-[700px] text-gray-200 md:text-xl">
                Your Trusted Lending Finance Partner...
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-12 lg:py-16 bg-gray-100 dark:bg-gray-800">
        <div>
          <div className="flex flex-col items-center justify-center space-y-4 pb-12 text-center">
            <h2
              className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl"
              data-aos="fade-up"
            >
              Do You Know?
            </h2>
            <p
              className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400 px-8"
              data-aos="fade-up"
            >
              SharpCredit is a consumer lending and asset finance service
              specifically designed for salary earners to meet urgent financial
              needs through a secured and reliable platform. It is quick,
              simple, convenient, and easy.
            </p>
          </div>
        </div>
      </section>

      <section className="container w-full py-12 md:py-24 bg-white dark:bg-gray-900">
        <div className="grid md:grid-cols-2 gap-20 px-4 md:px-6">
          <div
            className="shadow-lg rounded-md p-6 space-y-2"
            data-aos="fade-left"
          >
            <div className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm dark:bg-gray-800">
              Our Mission
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Mission Statement
            </h2>
            <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
              Our mission is to provide accessible and affordable financial
              solutions to individuals and businesses, empowering them to
              achieve their financial goals and improve their quality of life.
            </p>
          </div>
          <div
            className="shadow-lg rounded-md p-6 space-y-2"
            data-aos="fade-right"
          >
            <div className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm dark:bg-gray-800">
              Our Values
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Core Values
            </h2>
            <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
              At SharpCredit, we uphold the highest standards of integrity,
              transparency, and customer-centricity. Our values guide our
              actions and decisions, ensuring we provide the best possible
              service to our customers.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 bg-white dark:bg-gray-900">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:gap-24 items-center justify-center space-y-4 text-center">
            <div className="space-y-2 md:space-y-10 md:text-left">
              <div
                className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm dark:bg-gray-800"
                data-aos="fade-up"
              >
                Company History
              </div>
              <h2
                className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl"
                data-aos="fade-up"
              >
                Our History
              </h2>
              <p
                className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400"
                data-aos="fade-up"
              >
                Founded in 2010, SharpCredit has grown from a small startup to a
                leading player in the lending industry. Over the years, we have
                expanded our services and built a strong reputation for
                reliability and customer satisfaction.
              </p>
            </div>
            <Image
              src="/assets/about-us.avif"
              alt="SharpCredit's first office"
              width={500}
              height={300}
              className="rounded-xl mt-4"
              data-aos="fade-right"
            />
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 bg-gray-100 dark:bg-gray-800">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-12 md:gap-20 items-center justify-center space-y-4 text-left">
            <Image
              src="/assets/exchange.png"
              alt="Variety of financial services offered by SharpCredit"
              width={500}
              height={300}
              className="rounded-xl mt-4"
              data-aos="fade-right"
            />
            <div className="space-y-2">
              <div
                className="inline-block rounded-lg bg-white px-3 py-1 text-sm dark:bg-gray-900"
                data-aos="fade-up"
              >
                Our Services
              </div>
              <h2
                className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl"
                data-aos="fade-up"
              >
                Services We Offer
              </h2>
              <p
                className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-300"
                data-aos="fade-up"
              >
                SharpCredit offers a range of financial services including
                personal loans, asset financing, and credit consultancy. Our
                services are tailored to meet the diverse needs of our clients,
                ensuring they have access to the financial support they require.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 bg-white dark:bg-gray-900">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-12 md:gap-20 lg:gap-28 items-center justify-center space-y-4 text-center md:text-left">
            <div className="space-y-2">
              <div
                className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm dark:bg-gray-800"
                data-aos="fade-up"
              >
                Customer Support
              </div>
              <h2
                className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl"
                data-aos="fade-up"
              >
                Exceptional Customer Support
              </h2>
              <p
                className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400"
                data-aos="fade-up"
              >
                Our dedicated customer support team is available around the
                clock to assist with any queries or concerns. We pride ourselves
                on delivering exceptional service and ensuring our customers
                have a smooth and positive experience.
              </p>
            </div>
            <Image
              src="/assets/contact-us.webp"
              alt="SharpCredit customer support team"
              width={500}
              height={300}
              className="rounded-xl mt-4"
              data-aos="fade-right"
            />
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 bg-gray-100 dark:bg-gray-800">
        <div className="container px-4 md:px-6" data-aos="fade-up">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-white px-3 py-1 text-sm dark:bg-gray-900">
                Partnerships and Affiliations
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Our Partners
              </h2>
              <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-300">
                We collaborate with a wide range of partners to provide
                comprehensive financial solutions. Our affiliations with leading
                banks and financial institutions enhance our ability to serve
                our clients effectively.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
        <div className="container grid md:grid-cols-2 items-center md:gap-32 px-4 md:px-6">
          <div className="space-y-2" data-aos="fade-up">
            <div className="inline-block rounded-lg bg-white px-3 py-1 text-sm dark:bg-gray-900">
              Why Choose Us
            </div>
            <h2 className="text-3xl font-bold tracking-tighter md:py-8 sm:text-4xl md:text-5xl">
              Why Choose SharpCredit?
            </h2>
            <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-300">
              SharpCredit stands out for its customer-first approach,
              competitive interest rates, and flexible repayment options. Our
              streamlined loan application process and dedicated customer
              support team ensure you have a seamless experience from start to
              finish.
            </p>
          </div>
          <Image
            src="/assets/feature-1.jpg"
            alt="hands on contract agreement form"
            width={500}
            height={500}
            className="rounded-xl mt-4"
            data-aos="fade-left"
          />
        </div>
      </section>

      <section className="relative w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-gray-900">
        <div
          className="absolute inset-0"
          data-aos="fade-left"
          style={{
            backgroundImage:
              'url("/assets/vector-speech-bubble-dialog-box-icon-message-template-blue-clouds-text-lettering_195968-935.png")',
            backgroundPosition: "right bottom",
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
            opacity: 0.1,
            zIndex: 1,
          }}
        ></div>
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div
                className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm dark:bg-gray-800"
                data-aos="fade-up"
              >
                Customer Testimonials
              </div>
              <h2
                className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl"
                data-aos="fade-up"
              >
                What Our Customers Say
              </h2>
              <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                {'"'}SharpCredit provided me with the financial support I needed
                quickly and efficiently. Their service is top-notch, and their
                team is incredibly helpful.{'"'} - Jane Doe
              </p>
              <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                {'"'}I highly recommend SharpCredit to anyone in need of a loan.
                Their process is straightforward, and the terms are very
                reasonable.{'"'} - John Smith
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutUsPage;
