import { z } from "zod";
import {
    EMPLOYMENT_TYPE_VALUES,
    SALARY_FREQUENCY_VALUES,
    WORK_ARRANGEMENT_VALUES,
} from "./constants";

const emptyToNull = (value: string) => (value === "" ? null : value);

const optionalText = z.string().trim().transform(emptyToNull);

const optionalChoice = <T extends readonly [string, ...string[]]>(values: T) =>
    z.union([z.literal(""), z.enum(values)]).transform(emptyToNull);

const optionalDate = z
    .string()
    .trim()
    .regex(/^(\d{4}-\d{2}-\d{2})?$/, "Dates must be valid.")
    .transform(emptyToNull);

const optionalSalary = z
    .string()
    .trim()
    .transform((value) => (value === "" ? null : Number(value)))
    .refine((value) => value === null || (Number.isFinite(value) && value >= 0), {
        message: "Salary must be a non-negative number.",
    });

const optionalUrl = z
    .string()
    .trim()
    .refine(
        (value) => {
            if (value === "") return true;
            try {
                const url = new URL(value);
                return url.protocol === "http:" || url.protocol === "https:";
            } catch {
                return false;
            }
        },
        { message: "Job URL must start with http:// or https://." }
    )
    .transform(emptyToNull);

export const applicationFields = z.object({
    job_title: z.string().trim().min(1, "Job title is required."),
    company_name: z.string().trim().min(1, "Company is required."),
    location: optionalText,
    employment_type: optionalChoice(EMPLOYMENT_TYPE_VALUES),
    work_arrangement: optionalChoice(WORK_ARRANGEMENT_VALUES),
    salary_min: optionalSalary,
    salary_max: optionalSalary,
    salary_frequency: optionalChoice(SALARY_FREQUENCY_VALUES),
    job_url: optionalUrl,
    job_source: optionalText,
    job_description: optionalText,
    status_key: z.string().min(1, "Status is required."),
    application_date: optionalDate,
    notes: optionalText,
    contact_name: optionalText,
    contact_email: optionalText,
    last_contact_date: optionalDate,
    next_follow_up_date: optionalDate,
});

export const applicationFormSchema = applicationFields.refine(
    (data) =>
        data.salary_min === null || data.salary_max === null || data.salary_min <= data.salary_max,
    { message: "Minimum salary can't exceed maximum salary.", path: ["salary_max"] }
);

export function parseApplicationFormData(formData: FormData) {
    const raw = Object.fromEntries(
        Object.keys(applicationFields.shape).map((field) => [field, String(formData.get(field) ?? "")])
    );
    return applicationFormSchema.safeParse(raw);
}