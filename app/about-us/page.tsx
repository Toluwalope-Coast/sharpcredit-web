import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { LocateIcon, Mail, MailboxIcon, PhoneIcon } from "lucide-react";

const AboutUsPage = () => {
  return (
    <main className="flex flex-col min-h-[100vh]">
      <section
        className="relative w-full h-[80vh] py-12 md:py-24 lg:py-32"
        style={{
          backgroundImage: 'url("/assets/contact-us.webp")',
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
                About us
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
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Do you Know?
            </h2>
            <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
              SharpCredit is a consumer lending and asset finance service
              specifically designed for salary earners to meet an urgent
              financial need through a secured and reliable platform. It is
              quick, simple, convenient and easy.
            </p>
          </div>
        </div>
      </section>

      {/* <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm dark:bg-gray-800">
                Our Location
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Visit Our Office
              </h2>
              <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                Our headquarters is located in the heart of the city, with easy
                access to public transportation and ample parking.
              </p>
            </div>
            <div className="mx-auto w-full max-w-5xl">
              <Image
                alt="Office Location"
                className="rounded-lg"
                height="600"
                src="/placeholder.svg"
                style={{
                  aspectRatio: "1200/600",
                  objectFit: "cover",
                }}
                width="1200"
              />
            </div>
          </div>
        </div>
      </section> */}
    </main>
  );
};

export default AboutUsPage;
