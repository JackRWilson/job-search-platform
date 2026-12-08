import {
    BarChart3,
    Briefcase,
    FileText,
    LayoutDashboard,
    type LucideIcon,
    Search,
    Settings,
    Sparkles,
} from "lucide-react";

export type NavItem = {
    href: string;
    label: string;
    icon: LucideIcon;
};

export const navigation: NavItem[] = [
    { href: "/overview", label: "Overview", icon: LayoutDashboard },
    { href: "/jobs", label: "Job Search", icon: Search },
    { href: "/applications", label: "Applications", icon: Briefcase },
    { href: "/resumes", label: "Resume Manager", icon: FileText },
    { href: "/matching", label: "AI Job Matching", icon: Sparkles },
    { href: "/analytics", label: "Analytics", icon: BarChart3 },
    { href: "/settings", label: "Settings", icon: Settings },
];