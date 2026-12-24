import { describe, it, expect } from "vitest";
import type { ComponentType } from "react";
import { render, screen, within } from "@testing-library/react";
import {
  RouterContextProvider,
  createMemoryHistory,
  createRouter,
  createRootRoute,
} from "@tanstack/react-router";
import {
  PROJECTS,
  PROJECTS_SORTED,
  sortProjects,
  type Project,
} from "@/lib/projects";
import { PortfolioGrid } from "@/components/sections/portfolio-grid";
import { Route } from "@/routes/work/index";

const WorkPage = Route.options.component as ComponentType;

describe("PROJECTS (shared source)", () => {
  it("lists Gemprint first with its screenshot image", () => {
    expect(PROJECTS_SORTED[0].title).toBe("Gemprint");
    expect(PROJECTS_SORTED[0].image).toBe("/images/gemprint-screenshot.png");
  });

  it("gives every project a title, href, category, description, and ISO date", () => {
    for (const p of PROJECTS) {
      expect(p.title).toBeTruthy();
      expect(p.href).toMatch(/^https:\/\//);
      expect(p.category).toBeTruthy();
      expect(p.description).toBeTruthy();
      expect(p.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("orders projects newest-first by date", () => {
    const dates = PROJECTS_SORTED.map((p) => p.date);
    expect(dates).toEqual([...dates].sort().reverse());
  });
});

describe("sortProjects (date-driven ordering)", () => {
  const sample: Project[] = [
    {
      title: "Older",
      date: "2024-01-01",
      category: "Cat",
      description: "Desc",
      href: "https://example.com",
    },
    {
      title: "Newest",
      date: "2026-01-01",
      category: "Cat",
      description: "Desc",
      href: "https://example.com",
    },
    {
      title: "Middle",
      date: "2025-01-01",
      category: "Cat",
      description: "Desc",
      href: "https://example.com",
    },
  ];

  it("sorts descending by date", () => {
    expect(sortProjects(sample).map((p) => p.title)).toEqual([
      "Newest",
      "Middle",
      "Older",
    ]);
  });

  it("reorders when a project's date is edited", () => {
    const edited = sample.map((p) =>
      p.title === "Older" ? { ...p, date: "2027-01-01" } : p,
    );
    expect(sortProjects(edited).map((p) => p.title)).toEqual([
      "Older",
      "Newest",
      "Middle",
    ]);
  });

  it("breaks date ties deterministically by title", () => {
    const tied = sample.map((p) => ({ ...p, date: "2026-01-01" }));
    expect(sortProjects(tied).map((p) => p.title)).toEqual([
      "Middle",
      "Newest",
      "Older",
    ]);
  });

  it("does not mutate the input array", () => {
    const original = [...sample];
    sortProjects(sample);
    expect(sample).toEqual(original);
  });
});

describe("PortfolioGrid (homepage work section)", () => {
  it("renders Gemprint as the first project card with its image", () => {
    render(<PortfolioGrid />);
    const cards = screen
      .getAllByRole("link")
      .filter((a) => a.getAttribute("href")?.startsWith("https://"));
    expect(cards[0]).toHaveTextContent("Gemprint");
    const img = within(cards[0] as HTMLElement).getByAltText("Gemprint");
    expect(img).toHaveAttribute("src", "/images/gemprint-screenshot.png");
  });
});

describe("WorkPage (/work route)", () => {
  it("renders Gemprint as the first project card with its image", () => {
    const rootRoute = createRootRoute();
    const router = createRouter({
      routeTree: rootRoute,
      history: createMemoryHistory({ initialEntries: ["/work"] }),
    });
    render(
      <RouterContextProvider router={router}>
        <WorkPage />
      </RouterContextProvider>,
    );
    const cards = screen
      .getAllByRole("link")
      .filter((a) => a.getAttribute("href")?.startsWith("https://"));
    expect(cards[0]).toHaveTextContent("Gemprint");
    const img = within(cards[0] as HTMLElement).getByAltText("Gemprint");
    expect(img).toHaveAttribute("src", "/images/gemprint-screenshot.png");
  });
});
