import type { LucideIcon } from "lucide-react";
import {
  Bot,
  Phone,
  Workflow,
  Target,
  Database,
  MessageCircle,
} from "lucide-react";

export type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    icon: Bot,
    title: "AI Agents",
    description:
      "Custom AI assistants that handle customer support, internal ops, and repetitive decisions — trained on your data.",
  },
  {
    icon: Phone,
    title: "Voice AI Systems",
    description:
      "AI receptionists and voice calling agents that answer, qualify, and book — without a missed call.",
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    description:
      "Automate repetitive business processes end-to-end with n8n, Make, and Zapier, wired into your existing tools.",
  },
  {
    icon: Target,
    title: "Lead Generation Systems",
    description:
      "AI-powered outreach and CRM automation that finds, qualifies, and follows up with leads while you sleep.",
  },
  {
    icon: Database,
    title: "CRM Automation",
    description:
      "HubSpot, GoHighLevel, and Airtable workflows that keep records clean and pipelines moving on their own.",
  },
  {
    icon: MessageCircle,
    title: "AI Chatbots",
    description:
      "Website and WhatsApp AI assistants that answer instantly, sound human, and hand off cleanly when needed.",
  },
];
