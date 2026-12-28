import { describe, expect, it } from "vitest";

import {
  getDefaultProjectColour,
  getLabelDisplayName,
  getProjectColour,
} from "./projectLabel";

const priority = { name: "High Priority", colourCode: "#0d9488" };
const work = { name: "Projet : Travail", colourCode: "#0284c7" };
const other = { name: "Projet : Autre", colourCode: "#65a30d" };

describe("getProjectColour", () => {
  it("uses the project label whatever its place among the labels", () => {
    expect(getProjectColour([priority, work])).toBe("#0284c7");
    expect(getProjectColour([work, priority])).toBe("#0284c7");
  });

  it("prefers a specific project over the catch-all one", () => {
    expect(getProjectColour([other, work])).toBe("#0284c7");
    expect(getProjectColour([work, other])).toBe("#0284c7");
  });

  it("picks the same project whatever the order of the labels", () => {
    const kan = { name: "Projet : Kan", colourCode: "#db2777" };
    expect(getProjectColour([work, kan])).toBe("#db2777");
    expect(getProjectColour([kan, work])).toBe("#db2777");
  });

  it("matches the label dot when a project label has no colour", () => {
    expect(getProjectColour([{ ...work, colourCode: null }])).toBe("#3730a3");
  });

  it("ignores ordinary labels", () => {
    expect(getProjectColour([priority])).toBeNull();
    expect(getProjectColour([])).toBeNull();
  });
});

describe("getDefaultProjectColour", () => {
  it("uses the board's catch-all project", () => {
    expect(getDefaultProjectColour([priority, work, other])).toBe("#65a30d");
  });

  it("is empty on a board without a catch-all project", () => {
    expect(getDefaultProjectColour([priority, work])).toBeNull();
  });
});

describe("getLabelDisplayName", () => {
  it("drops the project prefix only", () => {
    expect(getLabelDisplayName(work)).toBe("Travail");
    expect(getLabelDisplayName({ ...work, name: "project: Kan" })).toBe("Kan");
    expect(getLabelDisplayName(priority)).toBe("High Priority");
    expect(getLabelDisplayName({ ...work, name: "Projet :" })).toBe("Projet :");
  });
});
