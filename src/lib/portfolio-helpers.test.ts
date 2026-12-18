import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  formatIndexNumber,
  formatLoaderPercent,
  formatTechSummary,
  getLoaderPhase,
  groupSkillsByCategory,
  isValidExternalUrl,
  validateProjects,
} from "./portfolio-helpers.ts";
import { PORTFOLIO_DATA } from "../data/portfolio.ts";

describe("portfolio-helpers", () => {
  it("formats zero-based indices as two-digit editorial numbers", () => {
    assert.equal(formatIndexNumber(0), "01");
    assert.equal(formatIndexNumber(2), "03");
    assert.equal(formatIndexNumber(9), "10");
  });

  it("formats project tech metadata with clean typographic separators", () => {
    assert.equal(
      formatTechSummary(["React", "Node.js", " ", "MongoDB"]),
      "React · Node.js · MongoDB"
    );
  });

  it("groups all skills cleanly by category without dropping items", () => {
    const grouped = groupSkillsByCategory(PORTFOLIO_DATA.skillsSection.skills);
    const totalGrouped =
      grouped.Language.length +
      grouped.Framework.length +
      grouped.Backend.length +
      grouped.Styling.length;

    assert.equal(totalGrouped, PORTFOLIO_DATA.skillsSection.skills.length);
    assert.ok(grouped.Language.length > 0);
    assert.ok(grouped.Framework.length > 0);
  });

  it("validates all portfolio project links, highlights, and 2+2 CV order", () => {
    const projects = PORTFOLIO_DATA.projectsSection.projects;
    const issues = validateProjects(projects);
    assert.deepEqual(issues, []);
    assert.equal(projects.length, 4);
    assert.equal(projects[0].kind, "Freelance");
    assert.equal(projects[1].kind, "Freelance");
    assert.equal(projects[0].highlighted, true);
    assert.equal(projects[1].highlighted, true);
    assert.equal(projects[2].kind, "Full-Stack");
    assert.equal(projects[3].kind, "Full-Stack");
  });

  it("rejects malformed external URLs", () => {
    assert.equal(isValidExternalUrl("https://github.com/DevNasim01"), true);
    assert.equal(isValidExternalUrl("not-a-url"), false);
  });

  it("formats loader percentages cleanly from 000 to 100 and resolves phases", () => {
    assert.equal(formatLoaderPercent(-5), "000");
    assert.equal(formatLoaderPercent(7), "007");
    assert.equal(formatLoaderPercent(42.4), "042");
    assert.equal(formatLoaderPercent(120), "100");
    assert.equal(getLoaderPhase(10), "Initializing Workspace");
    assert.equal(getLoaderPhase(50), "Syncing Motion & Assets");
    assert.equal(getLoaderPhase(85), "Calibrating Layout");
    assert.equal(getLoaderPhase(100), "Ready");
  });
});
