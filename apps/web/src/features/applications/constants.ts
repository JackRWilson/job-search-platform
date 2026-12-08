export const EMPLOYMENT_TYPE_VALUES = [
    "full_time",
    "part_time",
    "contract",
    "internship",
    "temporary",
    "other",
] as const;

export const EMPLOYMENT_TYPE_LABELS: Record<(typeof EMPLOYMENT_TYPE_VALUES)[number], string> = {
    full_time: "Full-time",
    part_time: "Part-time",
    contract: "Contract",
    internship: "Internship",
    temporary: "Temporary",
    other: "Other",
};

export const WORK_ARRANGEMENT_VALUES = ["remote", "hybrid", "on_site"] as const;

export const WORK_ARRANGEMENT_LABELS: Record<(typeof WORK_ARRANGEMENT_VALUES)[number], string> = {
    remote: "Remote",
    hybrid: "Hybrid",
    on_site: "On-site",
};

export const SALARY_FREQUENCY_VALUES = ["hourly", "daily", "weekly", "monthly", "yearly"] as const;

export const SALARY_FREQUENCY_LABELS: Record<(typeof SALARY_FREQUENCY_VALUES)[number], string> = {
    hourly: "Hourly",
    daily: "Daily",
    weekly: "Weekly",
    monthly: "Monthly",
    yearly: "Yearly",
};

export const SALARY_FREQUENCY_SHORT: Record<(typeof SALARY_FREQUENCY_VALUES)[number], string> = {
    hourly: "hr",
    daily: "day",
    weekly: "wk",
    monthly: "mo",
    yearly: "yr",
};