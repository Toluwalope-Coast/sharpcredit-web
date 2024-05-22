"use client";

import { ChangeEvent, useState } from "react";
import { motion } from "framer-motion";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, SubmitHandler } from "react-hook-form";
import { LoanFormSchema } from "@/lib/zodDefinition";
import { steps } from "@/lib/data";

type Inputs = z.infer<typeof LoanFormSchema>;

export default function Form() {
  const [previousStep, setPreviousStep] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [isMaxOffer, setIsMaxOffer] = useState<boolean>(false);
  const delta = currentStep - previousStep;

  const handleMaxOfferChange = (e: ChangeEvent<HTMLInputElement>) => {
    setIsMaxOffer(e.target.checked);
  };

  const {
    register,
    handleSubmit,
    watch,
    reset,
    trigger,
    formState: { errors },
  } = useForm<Inputs>({
    resolver: zodResolver(LoanFormSchema),
  });

  const processForm: SubmitHandler<Inputs> = (data) => {
    console.log(data);
    reset();
  };

  type FieldName = keyof Inputs;

  const next = async () => {
    const fields = steps[currentStep].fields;
    const output = await trigger(fields as FieldName[], { shouldFocus: true });

    if (!output) return;

    if (currentStep < steps.length - 1) {
      if (currentStep === steps.length - 2) {
        await handleSubmit(processForm)();
      }
      setPreviousStep(currentStep);
      setCurrentStep((step) => step + 1);
    }

    const maxOfferCheckbox = document.getElementById(
      "max-offer"
    ) as HTMLInputElement | null;
    const isMaxOfferChecked = maxOfferCheckbox?.checked;

    const desiredAmount = watch("desiredAmount");
    const isDesiredAmountEntered =
      desiredAmount !== undefined &&
      desiredAmount !== null &&
      !isNaN(desiredAmount);

    // Proceed to next step if either condition is met
    if (isMaxOfferChecked || isDesiredAmountEntered) {
      if (currentStep < steps.length - 1) {
        if (currentStep === steps.length - 2) {
          await handleSubmit(processForm)();
        }
        setPreviousStep(currentStep);
        setCurrentStep((step) => step + 1);
      }
    }
  };

  const prev = () => {
    if (currentStep > 0) {
      setPreviousStep(currentStep);
      setCurrentStep((step) => step - 1);
    }
  };

  return (
    <main className="h-[100vh] w-full flex justify-center items-center">
      <section className="absolute inset-0 mt-[3.5rem] shadow-lg rounded-md flex flex-col m-auto max-w-[95vw] sm:max-w-[50vw] h-[88vh] dark:bg-[#272727] p-8">
        {/* steps */}
        <nav aria-label="Progress">
          <ol role="list" className="flex space-x-2 sm:space-x-8 space-y-0">
            {steps.map((step, index) => (
              <li key={step.name} className="md:flex-1">
                {currentStep > index ? (
                  <div className="group flex w-full flex-col border-red-600 py-2 sm:pl-4 transition-colors md:border-t-4 md:pb-0 md:pl-0 md:pt-4">
                    <span className="text-sm font-medium text-red-600 transition-colors ">
                      {step.id}
                    </span>
                    <span className="text-sm font-medium">{step.name}</span>
                  </div>
                ) : currentStep === index ? (
                  <div
                    className="flex w-full flex-col border-red-600 py-2 sm:pl-4 md:border-t-4 md:pb-0 md:pl-0 md:pt-4"
                    aria-current="step"
                  >
                    <span className="text-sm font-medium text-red-600">
                      {step.id}
                    </span>
                    <span className="text-sm font-medium">{step.name}</span>
                  </div>
                ) : (
                  <div className="group flex w-full flex-col border-gray-200 py-2 sm:pl-4 transition-colors md:border-t-4 md:pb-0 md:pl-0 md:pt-4">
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
        {/* Form */}
        <form className="py-4" onSubmit={handleSubmit(processForm)}>
          {currentStep === 0 && (
            <motion.div
              initial={{ x: delta >= 0 ? "50%" : "-50%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.1, ease: "easeInOut" }}
            >
              <h2 className="text-base font-semibold leading-7 text-foreground">
                Personal Information
              </h2>
              <p className="mt-1 text-sm leading-6 text-gray-500">
                Apply with your Details.
              </p>
              <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                <div className="sm:col-span-3">
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium leading-6 text-foreground"
                  >
                    Phone Number
                  </label>
                  <div className="mt-2">
                    <input
                      type="number"
                      id="phone"
                      placeholder="Phone number"
                      {...register("phoneNumber", { valueAsNumber: true })}
                      className="block w-full rounded-md border-0 px-2 py-1.5 text-foreground shadow-sm ring-1 ring-inset ring-gray-500 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-sky-600 sm:text-sm sm:leading-6"
                    />
                    {errors.phoneNumber && (
                      <p className="mt-2 text-sm text-red-400">
                        {errors.phoneNumber.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="sm:col-span-3">
                  <label
                    htmlFor="accountNumber"
                    className="block text-sm font-medium leading-6 text-foreground"
                  >
                    Account Number
                  </label>
                  <div className="mt-2">
                    <input
                      type="number"
                      id="accountNumber"
                      placeholder="Account number"
                      {...register("accountNumber", { valueAsNumber: true })}
                      className="block w-full rounded-md border-0 px-2 py-1.5 text-foreground shadow-sm ring-1 ring-inset ring-gray-500 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-sky-600 sm:text-sm sm:leading-6"
                    />
                    {errors.accountNumber && (
                      <p className="mt-2 text-sm text-red-400">
                        {errors.accountNumber.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="sm:col-span-4">
                  <label
                    htmlFor="bankCode"
                    className="block text-sm font-medium leading-6 text-foreground"
                  >
                    Bank Code
                  </label>
                  <div className="mt-2">
                    <input
                      type="number"
                      id="bankCode"
                      placeholder="Bank code"
                      {...register("bankCode", { valueAsNumber: true })}
                      autoComplete="text"
                      className="block w-full rounded-md border-0 px-2 py-1.5 text-foreground shadow-sm ring-1 ring-inset ring-gray-500 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-sky-600 sm:text-sm sm:leading-6"
                    />
                    {errors.bankCode && (
                      <p className="mt-2 text-sm text-red-400">
                        {errors.bankCode.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 1 && (
            <motion.div
              initial={{ x: delta >= 0 ? "50%" : "-50%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.1, ease: "easeInOut" }}
            >
              <h2 className="text-base font-semibold leading-7 text-foreground">
                Loan Application
              </h2>
              <p className="mt-1 text-sm leading-6 text-gray-500">
                Apply here.
              </p>

              <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                <div className="col-span-full">
                  <label
                    htmlFor="desiredAmount"
                    className="block text-sm font-medium leading-6 text-foreground"
                  >
                    Desired Amount
                  </label>
                  <div className="mt-2">
                    <input
                      type="number"
                      id="desiredAmount"
                      placeholder="Desired Amount"
                      {...register("desiredAmount", { valueAsNumber: true })}
                      autoComplete="desiredAmount"
                      className="block w-full rounded-md border-0 px-2 py-1.5 text-foreground shadow-sm ring-1 ring-inset ring-gray-500 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-sky-600 sm:text-sm sm:leading-6"
                      disabled={isMaxOffer} // Disable input when Maximum Offer is checked
                    />
                    {/* Conditionally render error message */}
                    {!isMaxOffer && errors.desiredAmount && (
                      <p className="mt-2 text-sm text-red-400">
                        {errors.desiredAmount.message}
                      </p>
                    )}
                  </div>
                  <input
                    type="checkbox"
                    id="max-offer"
                    name="max-offer"
                    className="mt-4"
                    onChange={handleMaxOfferChange} // Update Maximum Offer state
                  />
                  <label htmlFor="max-offer">Maximum Offer</label>
                </div>

                <div className="sm:col-span-3">
                  <label
                    htmlFor="duration"
                    className="block text-sm font-medium leading-6 text-foreground"
                  >
                    Duration
                  </label>
                  <div className="mt-2">
                    <select
                      id="duration"
                      {...register("duration")}
                      autoComplete="duration-name"
                      className="block w-full rounded-md border-0 px-2 py-1.5 text-foreground shadow-sm ring-1 ring-inset ring-gray-500 focus:ring-2 focus:ring-inset focus:ring-sky-600 sm:max-w-xs sm:text-sm sm:leading-6"
                    >
                      <option>1 month</option>
                      <option>2 months</option>
                      <option>3 months</option>
                    </select>
                    {errors.duration && (
                      <p className="mt-2 text-sm text-red-400">
                        {errors.duration.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 2 && (
            <>
              <h2 className="text-base font-semibold leading-7 text-foreground">
                Complete
              </h2>
              <p className="mt-1 text-sm leading-6 text-gray-500">
                Thank you for your submission.
              </p>
            </>
          )}
        </form>
        {/* Navigation */}
        <div className="pt-5">
          <div className="flex justify-between">
            <button
              type="button"
              onClick={prev}
              disabled={currentStep === 0}
              className="rounded bg-white px-2 py-1 text-sm font-semibold text-sky-900 shadow-sm ring-1 ring-inset ring-sky-300 hover:bg-sky-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              PREVIOUS
            </button>
            <button
              type="button"
              onClick={next}
              disabled={currentStep === steps.length - 1}
              className="rounded bg-white px-2 py-1 text-sm font-semibold text-sky-900 shadow-sm ring-1 ring-inset ring-sky-300 hover:bg-sky-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              NEXT
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
