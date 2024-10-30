"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { LocateIcon, Mail, MailboxIcon, PhoneIcon } from "lucide-react";
import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import emailjs from "emailjs-com";
import { toast, ToastContainer } from "react-toastify";

export default function ContactUsPage() {
  interface IFormData {
    name: string;
    email: string;
    phone: string;
    message: string;
  }

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone_number: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [buttonText, setButtonText] = useState("Submit");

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

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const result = await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        formData,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );
      console.log("Message sent successfully:", result.text);
      toast.success("Message sent successfully!");
      setButtonText("Message Sent✅✅");

      // Show "Email Sent" for 5 seconds, then reset to "Submit"
      setTimeout(() => {
        setButtonText("Submit");
      }, 5000);
      setFormData({ name: "", email: "", phone_number: "", message: "" }); // Reset form

      sendToWhatsApp();
    } catch (error) {
      console.error("Failed to send message:", error);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const sendToWhatsApp = () => {
    const { name, email, phone_number, message } = formData;
    const whatsappMessage = `Hello, my name is ${name}.\n\nEmail: ${email}\nPhone: ${phone_number}\n\nMessage Attached:\n${message}`;
    const whatsappUrl = `https://wa.me/2348072991328?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <main className="flex flex-col min-h-[100vh]">
      <ToastContainer />
      <section
        className="relative w-full h-[60vh] md:h-[80vh] py-12 md:py-24 lg:py-32"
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
            <div
              className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm dark:bg-gray-800"
              data-aos="fade-up"
            >
              Contact Info
            </div>
            <h2
              className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl"
              data-aos="fade-up"
            >
              Get in Touch
            </h2>
            <p
              className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400"
              data-aos="fade-up"
            >
              Our team is here to assist you with any questions or concerns you
              may have.
            </p>
          </div>
        </div>
      </section>

      <section className="flex flex-col md:flex-row items-center justify-center gap-8 sm:gap-16 md:gap-28 bg-foreground w-full h-full py-12 px-8 md:px-12">
        <div className="flex flex-col">
          <Image
            src="/assets/contact.png"
            alt="clip art for contacting support"
            width={400}
            height={800}
            className="relative rounded-lg"
            data-aos="fade-right"
          />
          <div
            className="text-[16px] font-semibold flex flex-col justify-between gap-2 shadow-lg bg-gray-100 p-4 rounded-lg"
            data-aos="fade-right"
          >
            <div className="flex items-center gap-3 bg-background rounded-lg">
              <PhoneIcon
                size={35}
                className="text-red-500 p-2 hover:bg-emerald-500 hover:p-4 hover:text-white hover:rounded-md cursor-pointer"
              />
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                0903-7978-735
              </p>
            </div>
            <div className="flex items-center gap-3 bg-background rounded-lg">
              <Mail
                size={35}
                className="text-emerald-500 p-2 hover:bg-red-500 hover:p-4 hover:text-white hover:rounded-md cursor-pointer"
              />
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                info@sharpcreditng.com
              </p>
            </div>
            <div className="flex items-center gap-3 bg-background rounded-lg">
              <LocateIcon
                size={35}
                className="text-red-500 p-2 hover:bg-emerald-500 hover:p-4 hover:text-white hover:rounded-md cursor-pointer"
              />
              <div className="text-gray-500 dark:text-gray-400 text-sm">
                123 Main Street, Anytown USA
              </div>
            </div>
          </div>
        </div>

        <div className="w-full max-w-[24rem] space-y-2" data-aos="fade-left">
          <form
            onSubmit={handleSubmit}
            className="bg-white shadow-lg p-6 space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                placeholder="Enter your email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone_number"
                placeholder="Enter your phone number"
                type="tel"
                value={formData.phone_number}
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                placeholder="Enter your message or complaint"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>
            <Button className="w-full" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : buttonText}
            </Button>
          </form>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div
                className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm dark:bg-gray-800"
                data-aos="fade-up"
              >
                Our Location
              </div>
              <h2
                className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl"
                data-aos="fade-up"
              >
                Visit Our Office
              </h2>
              <p
                className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400"
                data-aos="fade-up"
              >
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
