import { SALARY_FREQUENCY_SHORT } from "./constants";

export function formatDate(value: string | null): string {
    if (!value) return "—";
    // Dates arrive as "YYYY-MM-DD". Build a local date manually: new Date("2026-01-05")
    // would parse as UTC and can display as the previous day in US time zones.
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}

export function formatSalary(
    min: number | null,
    max: number | null,
    frequency: string | null
): string {
    if (min === null && max === null) return "—";

    const money = (amount: number) =>
        amount.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            maximumFractionDigits: 0,
        });

    const range =
        min !== null && max !== null && min !== max
            ? `${money(min)} – ${money(max)}`
            : money((min ?? max) as number);

    const suffix = frequency
        ? SALARY_FREQUENCY_SHORT[frequency as keyof typeof SALARY_FREQUENCY_SHORT]
        : null;

    return suffix ? `${range} / ${suffix}` : range;
}