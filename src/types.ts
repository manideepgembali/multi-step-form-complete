import {z} from "zod"

export const personalInfoSchema=z.object({
    firstName:z.string().min(1,"First Name is required"),
    lastName:z.string().min(1,"last Name is required"),
    email:z.string().email ("Invalied email address"),
    phone:z.string().min(10,"Phone Number is too short"),
})

export const professionalInfoSchema=z.object({
    company:z.string().min(1,"Company is required"),
    position:z.string().min(1,"position is required"),
    experience:z.enum(["0-2","3-5","6-10","10+"]),
    industry:z.string().min(1,"industry is required"),
})

export const billingInfoSchema=z.object({
    cardNumber:z.string().min(16,"Card number must be 16 digits").max(16,"card number must be 16 digits"),
    cardHolder:z.string().min(1,"cardholder name is required"),
    expiryDate:z.string().min(4,"expiry date is required"),
    cvv:z.string().min(3,"Invalid cvv").max(4),
})

export type PersonalInfo=z.infer<typeof personalInfoSchema>;
export type ProfessionalInfo=z.infer<typeof professionalInfoSchema>;
export type BillingInfo=z.infer<typeof billingInfoSchema>;

export type StepFormData=PersonalInfo | ProfessionalInfo | BillingInfo;
export type AllFormFields=PersonalInfo & ProfessionalInfo & BillingInfo;

export interface Step{
    id:string,
    name:string,
    icon:React.ComponentType<{className?:string}>;
}