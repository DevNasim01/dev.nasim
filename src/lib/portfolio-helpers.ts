import type { SkillItem, ProjectItem } from "@/data/portfolio";

export function formatIndexNumber(index: number): string {
  const normalized = Math.max(1, Math.floor(index) + 1);
  return normalized < 10 ? `0${normalized}` : String(normalized);
}

export function groupSkillsByCategory(
  skills: readonly SkillItem[]
): Record<SkillItem["category"], SkillItem[]> {
  return skills.reduce(
    (acc, skill) => {
      acc[skill.category].push(skill);
      return acc;
    },
    {
      Language: [] as SkillItem[],
      Framework: [] as SkillItem[],
      Backend: [] as SkillItem[],
      Styling: [] as SkillItem[],
    }
  );
}

export function formatTechSummary(tech: readonly string[]): string {
  return tech.map((item) => item.trim()).filter(Boolean).join(" · ");
}

export function isValidExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function validateProjects(projects: readonly ProjectItem[]): string[] {
  const issues: string[] = [];
  for (const project of projects) {
    if (!project.title.trim()) {
      issues.push("Project is missing a title.");
    }
    if (!project.description.trim()) {
      issues.push(`Project ${project.title || "unknown"} is missing a description.`);
    }
    if (!project.highlights || project.highlights.length === 0) {
      issues.push(`Project ${project.title || "unknown"} is missing highlights.`);
    }
    if (project.link && !isValidExternalUrl(project.link)) {
      issues.push(`Project ${project.title} has invalid live URL.`);
    }
    if (!isValidExternalUrl(project.github)) {
      issues.push(`Project ${project.title} has invalid GitHub URL.`);
    }
  }
  return issues;
}

export function formatLoaderPercent(value: number): string {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return String(clamped).padStart(3, "0");
}

export function getLoaderPhase(percent: number): string {
  const clamped = Math.max(0, Math.min(100, percent));
  if (clamped < 32) return "Initializing Workspace";
  if (clamped < 68) return "Syncing Motion & Assets";
  if (clamped < 100) return "Calibrating Layout";
  return "Ready";
}
