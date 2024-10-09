"use client";

import { useState, ChangeEvent } from "react";
import { z } from "zod";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ConfirmModal } from "../components/Modal";

// Define the Zod schema for form validation
const schema = z.object({
  phone: z
    .string()
    .min(11, "Phone Number must be 11 digits")
    .max(11, "Phone Number must not exceed 11 digits")
    .refine(
      (val) => !isNaN(Number(val)),
      "Phone Number must be a valid number"
    ),
  accountNumber: z
    .string()
    .min(10, "Account Number must be 10 digits")
    .max(10, "Account Number must not exceed 10 digits")
    .refine(
      (val) => !isNaN(Number(val)),
      "Account Number must be a valid number"
    ),
  bankCode: z
    .string()
    .min(3, "Bank Code must be at least 3 digits")
    .refine((val) => !isNaN(Number(val)), "Bank Code must be a valid number"),
  amount: z.number().min(4, "Amount is required"),
  duration: z.string().nonempty("Duration is required"),
});

type Inputs = z.infer<typeof schema>;

const steps = [
  {
    id: 1,
    name: "Personal Information",
    fields: ["phone", "accountNumber", "bankCode"],
  },
  {
    id: 2,
    name: "Loan Application",
    fields: ["amount", "duration"],
  },
  {
    id: 3,
    name: "Complete",
    fields: [],
  },
];

export default function Component() {
  const [currentStep, setCurrentStep] = useState(0);
  const [previousStep, setPreviousStep] = useState(0);
  const [isMaxOffer, setIsMaxOffer] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const delta = currentStep - previousStep;

  const handleMaxOfferChange = (e: ChangeEvent<HTMLInputElement>) => {
    setIsMaxOffer(e.target.checked);
  };

  const {
    register,
    handleSubmit,
    reset,
    trigger,
    formState: { errors },
  } = useForm<Inputs>({
    resolver: zodResolver(schema),
  });

  const router = useRouter();
  const [formData, setFormData] = useState<Inputs | null>(null);

  // Open modal to confirm submission
  const openModal = (data: Inputs) => {
    setFormData(data);
    setIsModalOpen(true);
  };

  // Handle confirm
  const onConfirm = () => {
    if (formData) {
      console.log(formData); // Process the form data here
      reset();
      setIsModalOpen(false);
      router.push("/dashboard");
    }
  };

  // Form submit handler
  const processForm: SubmitHandler<Inputs> = (data) => {
    openModal(data);
  };

  const next = async () => {
    const fields = steps[currentStep].fields;
    const isValid = await trigger(fields as (keyof Inputs)[], {
      shouldFocus: true,
    });

    if (isValid) {
      setPreviousStep(currentStep);
      setCurrentStep((step) => step + 1);
    }
  };

  const prev = () => {
    if (currentStep > 0) {
      setPreviousStep(currentStep);
      setCurrentStep((step) => step - 1);
    }
  };

  return (
    <section className="flex items-center justify-center">
      <form
        className="bg-background rounded-lg shadow-lg p-6 space-y-4 md:max-w-[40vw] relative z-10"
        onSubmit={handleSubmit(processForm)}
      >
        <nav aria-label="Progress">
          <ol role="list" className="flex space-x-2 sm:space-x-8 space-y-0">
            {steps.map((step, index) => (
              <li key={step.name} className="md:flex-1">
                {currentStep > index ? (
                  <div className="group flex w-full flex-col border-red-600 py-2 pl-4 transition-colors border-t-4 md:pb-0 md:pl-0 md:pt-4">
                    <span className="text-sm font-medium text-red-600 transition-colors ">
                      {step.id}
                    </span>
                    <span className="text-sm font-medium">{step.name}</span>
                  </div>
                ) : currentStep === index ? (
                  <div
                    className="flex w-full flex-col border-red-600 py-2 sm:pl-4 border-t-4 md:pb-0 md:pl-0 md:pt-4"
                    aria-current="step"
                  >
                    <span className="text-sm font-medium text-red-600">
                      {step.id}
                    </span>
                    <span className="text-sm font-medium">{step.name}</span>
                  </div>
                ) : (
                  <div className="group flex w-full flex-col border-gray-200 py-2 sm:pl-4 transition-colors border-t-4 md:pb-0 md:pl-0 md:pt-4">
                    <span className="text-sm font-medium text-gray-500 transition-colors">
                      {step.id}
                    </span>
                    <span className="text-sm font-medium">{step.name}</span>
                  </div>
                )}
              </li>
            ))}
          </ol>
        </nav>

        {currentStep === 0 && (
          <motion.div
            initial={{ x: delta >= 0 ? "50%" : "-50%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.1, ease: "easeInOut" }}
          >
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                placeholder="Enter your phone number"
                type="text"
                {...register("phone")}
                className="border rounded-md"
              />
              {errors.phone && (
                <span className="text-red-500">{errors.phone.message}</span>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="accountNumber">Account Number</Label>
              <Input
                id="accountNumber"
                placeholder="Enter your account number"
                type="text"
                {...register("accountNumber")}
                className="border rounded-md"
              />
              {errors.accountNumber && (
                <span className="text-red-500">
                  {errors.accountNumber.message}
                </span>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="bankCode">Bank Code</Label>
              <Input
                id="bankCode"
                placeholder="Enter your bank code"
                type="text"
                {...register("bankCode")}
                className="border rounded-md"
              />
              {errors.bankCode && (
                <span className="text-red-500">{errors.bankCode.message}</span>
              )}
            </div>
          </motion.div>
        )}

        {currentStep === 1 && (
          <motion.div
            initial={{ x: delta >= 0 ? "50%" : "-50%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.1, ease: "easeInOut" }}
          >
            <div className="flex flex-col">
              <Label htmlFor="amount">Principal Amount</Label>
              <Input
                id="amount"
                placeholder="Enter loan amount"
                type="number"
                {...register("amount", { valueAsNumber: true })}
                disabled={isMaxOffer}
                className="border rounded-md mt-2"
              />
              {!isMaxOffer && errors.amount && (
                <span className="text-red-500">{errors.amount.message}</span>
              )}
              <div>
                <input
                  type="checkbox"
                  id="max-offer"
                  name="max-offer"
                  className="mt-4 border rounded-md"
                  onChange={handleMaxOfferChange}
                />
                <Label htmlFor="max-offer">Maximum Offer</Label>
              </div>
            </div>

            <div className="space-y-2 pt-4 pr-2 flex flex-col">
              <Label htmlFor="duration">Tenure</Label>
              <select
                id="duration"
                {...register("duration")}
                className="border rounded-md py-2"
              >
                <option value="">Select duration</option>
                <option value="1 month">1 month</option>
                <option value="3 months">2 months</option>
                <option value="6 months">3 months</option>
              </select>
              {errors.duration && (
                <span className="text-red-500">{errors.duration.message}</span>
              )}
            </div>
          </motion.div>
        )}

        {currentStep === 2 && (
          <motion.div
            initial={{ x: delta >= 0 ? "50%" : "-50%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.1, ease: "easeInOut" }}
          >
            <div className="space-y-4 text-center">
              <h2 className="text-xl font-semibold">Review & Submit</h2>
              <p>Please review your application before submitting.</p>
            </div>
          </motion.div>
        )}

        <ConfirmModal
          open={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onConfirm={onConfirm}
        />

        <div className="space-y-4 flex justify-between items-center">
          <Button
            className="bg-red-400"
            disabled={currentStep === 0}
            onClick={prev}
          >
            Previous
          </Button>
          {currentStep === steps.length - 1 ? (
            <Button
              type="submit"
              className="bg-red-500"
              onClick={handleSubmit(processForm)}
            >
              Submit
            </Button>
          ) : (
            <Button className="bg-red-500" onClick={next}>
              Next
            </Button>
          )}
        </div>
      </form>
    </section>
  );
}
