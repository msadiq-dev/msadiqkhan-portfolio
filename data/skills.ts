export type SkillCategory =
  | "Frontend"
  | "Backend"
  | "AI & Automation"
  | "Tools & DevOps";

export type SkillBadge = "Core" | "Advanced" | "Proficient";

export type SkillColor =
  | "#FBBF24"
  | "#FB8C00"
  | "#00BFFF"
  | "#2DD4BF"
  | "#22C55E"
  | "#A78BFA"
  | "#F87171"
  | "#94A3B8";

export type SkillIconName =
  | "Braces"
  | "Atom"
  | "Layers"
  | "FileCode2"
  | "Palette"
  | "Smartphone"
  | "Server"
  | "Route"
  | "Database"
  | "ArrowLeftRight"
  | "Workflow"
  | "Bot"
  | "Repeat"
  | "BrainCircuit"
  | "Terminal"
  | "Plug"
  | "Webhook"
  | "GitBranch"
  | "FolderGit2"
  | "Rocket"
  | "Bug";

export interface SkillItem {
  name: string;
  category: SkillCategory;
  icon: SkillIconName | (string & {});
  color: SkillColor | (string & {});
  badge?: SkillBadge;
  percentage?: number;
}

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  "Frontend",
  "Backend",
  "AI & Automation",
  "Tools & DevOps",
] as const;

// To display a proficiency badge or bar on any skill, add:
// badge: "Core" | "Advanced" | "Proficient", percentage: 85
export const skills: SkillItem[] = [
  { name: "JavaScript", category: "Frontend", icon: "Braces", color: "#FBBF24" },
  { name: "React.js", category: "Frontend", icon: "Atom", color: "#00BFFF" },
  { name: "Next.js", category: "Frontend", icon: "Layers", color: "#94A3B8" },
  { name: "HTML", category: "Frontend", icon: "FileCode2", color: "#FB8C00" },
  { name: "CSS", category: "Frontend", icon: "Palette", color: "#A78BFA" },
  {
    name: "Responsive Web Design",
    category: "Frontend",
    icon: "Smartphone",
    color: "#2DD4BF",
  },

  { name: "Node.js", category: "Backend", icon: "Server", color: "#22C55E" },
  { name: "Express.js", category: "Backend", icon: "Route", color: "#F87171" },
  { name: "MongoDB", category: "Backend", icon: "Database", color: "#FBBF24" },
  {
    name: "REST APIs",
    category: "Backend",
    icon: "ArrowLeftRight",
    color: "#00BFFF",
  },

  {
    name: "n8n Workflow Design",
    category: "AI & Automation",
    icon: "Workflow",
    color: "#94A3B8",
  },
  {
    name: "AI Agents",
    category: "AI & Automation",
    icon: "Bot",
    color: "#FB8C00",
  },
  {
    name: "Workflow Automation",
    category: "AI & Automation",
    icon: "Repeat",
    color: "#A78BFA",
  },
  {
    name: "LLM Integration",
    category: "AI & Automation",
    icon: "BrainCircuit",
    color: "#2DD4BF",
  },
  {
    name: "Prompt Engineering",
    category: "AI & Automation",
    icon: "Terminal",
    color: "#22C55E",
  },
  {
    name: "API Integration",
    category: "AI & Automation",
    icon: "Plug",
    color: "#F87171",
  },
  {
    name: "Webhooks",
    category: "AI & Automation",
    icon: "Webhook",
    color: "#FBBF24",
  },

  {
    name: "Git",
    category: "Tools & DevOps",
    icon: "GitBranch",
    color: "#00BFFF",
  },
  {
    name: "GitHub",
    category: "Tools & DevOps",
    icon: "FolderGit2",
    color: "#94A3B8",
  },
  {
    name: "Deployment",
    category: "Tools & DevOps",
    icon: "Rocket",
    color: "#FB8C00",
  },
  {
    name: "Debugging",
    category: "Tools & DevOps",
    icon: "Bug",
    color: "#A78BFA",
  },
];
