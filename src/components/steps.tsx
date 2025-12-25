//import React from "react";

import { Label } from "@radix-ui/react-label";
import FormField from "./form-field";
import { CardTitle } from "./ui/card";
import type { StepFormData } from "@/types";
import type { useForm } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { useState } from "react";

interface StepProps {
  register: ReturnType<typeof useForm<StepFormData>>["register"];
  errors: Record<string, { message?: string }>;
  setValue?: ReturnType<typeof useForm<StepFormData>>["setValue"];
}

const PersonalInfoStep = ({ register, errors }: StepProps) => {
  return (
    <div className="space-y-4">
      <CardTitle className="text-xl">Personal Information</CardTitle>
      <div className="grid grid-cols-2 gap-4">
        <FormField
          id="firstName"
          label="First Name"
          register={register}
          errors={errors}
        />
        <FormField
          id="lastName"
          label="Last Name"
          register={register}
          errors={errors}
        />
      </div>
      <FormField
        id="email"
        label="Email Address"
        register={register}
        errors={errors}
        type="email"
      />
      <FormField
        id="phone"
        label="Phone Number"
        register={register}
        errors={errors}
        type="tel"
      />
    </div>
  );
};
const ProfessionalInfoStep = ({ register, errors, setValue }: StepProps) => {
  const [experience, setExperience] = useState("");
  return (
    <div className="space-y-4">
      <CardTitle className="text-xl">Professional Information</CardTitle>
      <FormField
        id="company"
        label="Company"
        register={register}
        errors={errors}
      />
      <FormField
        id="position"
        label="Position"
        register={register}
        errors={errors}
      />
      <div className="space-y-2">
        <Label htmlFor="experience">Years of Experience</Label>
        <Select
          onValueChange={(value) => {
            setValue?.(
              "experience",
              value as Extract<
                StepFormData,
                { experience: string }
              >["experience"],
              { shouldValidate: true }
            );
            setExperience(value);
          }}
          value={experience}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select Experience" />{" "}
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0-2">0-2years</SelectItem>
            <SelectItem value="3-5">3-5years</SelectItem>
            <SelectItem value="6-10">6-10years</SelectItem>
            <SelectItem value="10+">10+years</SelectItem>
          </SelectContent>
        </Select>
        {errors.experience && (
          <p className="text-sm text-destructive">
            {errors.experience.message}
          </p>
        )}
        <FormField
          id="industry"
          label="Industry"
          register={register}
          errors={errors}
        />
      </div>
    </div>
  );
};
const BillingInfoStep = ({ register, errors }: StepProps) => {
  return (
    <div>
      <div className="space-y-4">
        <CardTitle className="text-xl">Professional Information</CardTitle>
        <FormField
          id="cardNumber"
          label="Card Number"
          register={register}
          errors={errors}
          maxLength={16}
        />
        <FormField
          id="cardHolder"
          label="Card Holder name"
          register={register}
          errors={errors}
        />
        <div className="grid grid-cols-2 gap-4">
          <FormField
            id="expiryDate"
            label="Expiry Date"
            register={register}
            errors={errors}
            maxLength={5}
          />
          <FormField
            id="cvv"
            label="CVV"
            register={register}
            errors={errors}
            maxLength={4}
          />
        </div>
      </div>
    </div>
  );
};

export { ProfessionalInfoStep, PersonalInfoStep, BillingInfoStep };
