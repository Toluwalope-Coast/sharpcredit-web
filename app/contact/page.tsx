import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { LocateIcon, Mail, MailboxIcon, PhoneIcon } from "lucide-react";

export default function ContactUsPage() {
  return (
    <main className="flex flex-col min-h-[100vh]">
      <section
        className="relative w-full h-[60vh] md:h-[100vh] py-12 md:py-24 lg:py-32"
        style={{
          backgroundImage: 'url("/assets/contact-us.webp")',
          backgroundRepeat: "no-repeat",
          backgroundSize: "1400px",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute z-30 inset-0 bg-black/50"></div>
        <div className="container flex justify-center items-center h-[50vh] px-4 md:px-6">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="relative z-50 space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl md:text-5xl lg:text-6xl/none">
                Contact Us
              </h1>
              <p className="mx-auto max-w-[700px] text-gray-200 md:text-xl">
                Have a question or need assistance? Fill out the form below and
                one of our representatives will be in touch.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-12 lg:py-16 bg-gray-100 dark:bg-gray-800">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 pb-12 text-center">
            <div className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm dark:bg-gray-800">
              Contact Info
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Get in Touch
            </h2>
            <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
              Our team is here to assist you with any questions or concerns you
              may have.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:gap-12 md:gap-20 md:grid-cols-2 items-center bg-foreground w-full h-full md:h-[78vh] pt-12 pb-8">
            <Image
              src="/assets/contact.png"
              alt="clip art for contacting support"
              width={600}
              height={1000}
              className="relative md:pl-12"
            />

            <div className="w-full max-w-md space-y-2">
              <form className="bg-white shadow-lg p-6 space-y-4 relative z-50">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    placeholder="Enter your name"
                    className="border-b-2 pl-0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    placeholder="Enter your email"
                    type="email"
                    className="border-b-2 pl-0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    placeholder="Enter your phone number"
                    type="phone"
                    className="border-b-2 pl-0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    className="min-h-[100px] border-b-2 bg-gray-200"
                    id="message"
                    placeholder="Enter your message"
                  />
                </div>
                <Button className="w-full" type="submit">
                  Submit
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="text-[16px] font-semibold md:pt-28 py-12 flex flex-col md:flex-row w-[80vw] justify-between item-center mx-auto">
        <div className="flex items-center gap-3 pb-3">
          <PhoneIcon
            size={50}
            className="text-red-500 p-2 hover:bg-emerald-500 hover:p-4 hover:text-white hover:rounded-md cursor-pointer"
          />
          <p className="text-gray-500 dark:text-gray-400">0903-7978-735</p>
        </div>
        <div className="flex items-center gap-3 pb-3">
          <Mail
            size={50}
            className="text-emerald-500 p-2 hover:bg-red-500 hover:p-4 hover:text-white hover:rounded-md cursor-pointer"
          />
          <p className="text-gray-500 dark:text-gray-400">
            info@sharpcreditng.com
          </p>
        </div>
        <div className="flex items-center gap-3">
          <LocateIcon
            size={50}
            className="text-red-500 p-2 hover:bg-emerald-500 hover:p-4 hover:text-white hover:rounded-md cursor-pointer"
          />
          <div className="text-gray-500 dark:text-gray-400">
            123 Main Street, Anytown USA
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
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
      </section>
    </main>
  );
}
