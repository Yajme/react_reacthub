// src/utils/iconMap.ts
import {
  Zap,
  FileText,
  Terminal,
  User,
  LayoutDashboard,
  BookOpen,
  Code,
  Code2,
  Database,
  Globe,
  Layers,
  Lock,
  Rocket,
  Settings,
  Shield,
  Star,
  Cpu,
  GitBranch,
  Package,
  Server,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  Zap,
  FileText,
  Terminal,
  User,
  LayoutDashboard,
  BookOpen,
  Code,
  Code2,
  Database,
  Globe,
  Layers,
  Lock,
  Rocket,
  Settings,
  Shield,
  Star,
  Cpu,
  GitBranch,
  Package,
  Server,
};

// Helper function to get icon safely with a fallback
export const getIcon = (name: string): LucideIcon => {
  return iconMap[name] ?? Zap;
};
