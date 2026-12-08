import type { Database } from "@/types/database";

export type ApplicationRow = Database["public"]["Tables"]["applications"]["Row"];
export type StatusRow = Database["public"]["Tables"]["application_statuses"]["Row"];