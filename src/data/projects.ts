export type Project = {
  slug: string;
  title: string;
  category: string;
  problem: string;
  solution: string;
  workflow: string[];
  roi: string;
  stack: string[];
};

export const projects: Project[] = [
  {
    slug: "ai-restaurant-receptionist",
    title: "AI Restaurant Receptionist",
    category: "Voice AI",
    problem:
      "A multi-location restaurant group was losing bookings to missed calls during peak hours.",
    solution:
      "A voice AI receptionist that answers every call, takes reservations, and handles FAQs in a natural voice.",
    workflow: ["Incoming Call", "Speech-to-Text", "AI Agent", "Reservation System"],
    roi: "Missed calls cut by 92%, reservations up 31%",
    stack: ["Vapi", "OpenAI", "Twilio", "Airtable"],
  },
  {
    slug: "real-estate-lead-ai",
    title: "Real Estate Lead AI",
    category: "Lead Qualification",
    problem:
      "Agents were spending hours manually qualifying inbound leads before ever speaking to a serious buyer.",
    solution:
      "An AI qualification agent that scores leads, updates the CRM, and follows up automatically over WhatsApp.",
    workflow: ["Lead Form", "AI Qualification", "CRM Update", "WhatsApp Follow-up"],
    roi: "18+ hours/week saved, response time down to under 2 minutes",
    stack: ["n8n", "OpenAI", "GoHighLevel", "WhatsApp API"],
  },
  {
    slug: "recruitment-automation",
    title: "Recruitment Automation",
    category: "HR Automation",
    problem:
      "A growing agency was drowning in resumes with no consistent way to shortlist or schedule interviews.",
    solution:
      "An automated pipeline that screens resumes, ranks candidates, and books interviews without manual review.",
    workflow: ["Resume Intake", "AI Screening", "Interview Scheduling", "Email Pipeline"],
    roi: "Time-to-shortlist reduced from 5 days to 4 hours",
    stack: ["Make", "OpenAI", "Google Calendar", "Gmail API"],
  },
  {
    slug: "invoice-ocr-ai",
    title: "Invoice OCR AI",
    category: "Finance Automation",
    problem:
      "Finance staff manually re-typed hundreds of vendor invoices into the ERP every month.",
    solution:
      "An OCR + AI pipeline that reads invoices, extracts line items, and pushes clean records into the ERP.",
    workflow: ["Invoice Upload", "OCR Extraction", "AI Validation", "ERP Sync"],
    roi: "Manual entry eliminated, error rate down to under 1%",
    stack: ["OpenAI", "n8n", "Supabase", "ERP API"],
  },
];
