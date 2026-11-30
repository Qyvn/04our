/** 4 HEALTH: content for the physiotherapy education section. Placeholder library items:
 *  titles describe planned sessions; no videos are published yet. */

export const PRACTICE = {
  brand: "4 Health",
  practitioner: "Anele Ngubane",
  line: "Anele Ngubane Physio",
  regNo: "PT0142450",
};

export type HealthCategory = {
  slug: string;
  name: string;
  blurb: string;
};

export const CATEGORIES: HealthCategory[] = [
  { slug: "mobility", name: "Mobility & Flexibility", blurb: "Joint range, control and easy daily movement." },
  { slug: "back-neck", name: "Back & Neck", blurb: "Posture, desk-day stiffness and spinal strength." },
  { slug: "shoulder", name: "Shoulder", blurb: "Overhead strength, stability and comfortable reach." },
  { slug: "knee", name: "Knee", blurb: "Loading, alignment and confidence on stairs and the pitch." },
  { slug: "injury-prevention", name: "Injury Prevention", blurb: "Warm-ups, load management and resilient tissue." },
  { slug: "rehabilitation", name: "Rehabilitation", blurb: "Structured, progressive returns after injury." },
];

export type HealthVideo = {
  id: string;
  category: string;
  title: string;
  summary: string;
  level: "Beginner" | "Intermediate" | "All levels";
};

export const VIDEOS: HealthVideo[] = [
  { id: "m1", category: "mobility", title: "Hip mobility essentials", summary: "Open up the hips for walking, squatting and sport.", level: "All levels" },
  { id: "m2", category: "mobility", title: "Thoracic spine rotation", summary: "Restore upper-back rotation for breathing and posture.", level: "Beginner" },
  { id: "m3", category: "mobility", title: "Ankle range for squats", summary: "Build ankle dorsiflexion for deeper, safer squats.", level: "Intermediate" },
  { id: "b1", category: "back-neck", title: "Desk-day neck reset", summary: "Short routine to ease neck tension between tasks.", level: "Beginner" },
  { id: "b2", category: "back-neck", title: "Core control for the low back", summary: "Foundational trunk control to support the spine.", level: "All levels" },
  { id: "b3", category: "back-neck", title: "Hinge pattern basics", summary: "Learn to bend and lift with a confident hip hinge.", level: "Beginner" },
  { id: "s1", category: "shoulder", title: "Rotator cuff foundations", summary: "Gentle strength work for a stable shoulder.", level: "Beginner" },
  { id: "s2", category: "shoulder", title: "Scapular control", summary: "Shoulder-blade movement for pain-free reaching.", level: "All levels" },
  { id: "s3", category: "shoulder", title: "Overhead strength progressions", summary: "Graded loading for overhead work and sport.", level: "Intermediate" },
  { id: "k1", category: "knee", title: "Quadriceps activation", summary: "Wake up the quads to support the knee.", level: "Beginner" },
  { id: "k2", category: "knee", title: "Single-leg balance & control", summary: "Knee alignment and balance on one leg.", level: "All levels" },
  { id: "k3", category: "knee", title: "Step-down progressions", summary: "Control on stairs and slopes, step by step.", level: "Intermediate" },
  { id: "p1", category: "injury-prevention", title: "Dynamic warm-up for football", summary: "A pitch-side warm-up to prepare muscles and joints.", level: "All levels" },
  { id: "p2", category: "injury-prevention", title: "Hamstring resilience", summary: "Strength work that helps protect the hamstrings.", level: "Intermediate" },
  { id: "p3", category: "injury-prevention", title: "Managing training load", summary: "How to build up training without overdoing it.", level: "All levels" },
  { id: "r1", category: "rehabilitation", title: "Ankle sprain: early stages", summary: "What gentle early movement can look like.", level: "Beginner" },
  { id: "r2", category: "rehabilitation", title: "Return-to-run principles", summary: "Milestones to consider before running again.", level: "Intermediate" },
  { id: "r3", category: "rehabilitation", title: "Rebuilding strength after injury", summary: "Progressive loading, explained simply.", level: "All levels" },
];

export const TIERS = [
  {
    id: "monthly",
    name: "Monthly",
    cadence: "per month",
    note: "Flexible. Cancel any time once memberships open.",
    features: ["Full members' video library", "New sessions as they are released", "Programmes by body area"],
  },
  {
    id: "annual",
    name: "Annual",
    cadence: "per year",
    note: "One payment for the year. Pricing to be confirmed.",
    features: ["Everything in Monthly", "Twelve months of access", "Early access to new programmes"],
  },
];
