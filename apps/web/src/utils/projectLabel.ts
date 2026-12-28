import { FALLBACK_DOT_COLOUR } from "./labelColours";

interface Label {
  name: string;
  colourCode: string | null;
}

const PROJECT_PREFIX = /^(?:projet|project)\s*:\s*/i;
const DEFAULT_PROJECT_NAMES = ["autre", "other"];

export const isProjectLabel = ({ name }: Label): boolean =>
  PROJECT_PREFIX.test(name);

export const getLabelDisplayName = ({ name }: Label): string =>
  name.replace(PROJECT_PREFIX, "") || name;

const isCatchAll = (label: Label): boolean =>
  isProjectLabel(label) &&
  DEFAULT_PROJECT_NAMES.includes(
    getLabelDisplayName(label).trim().toLowerCase(),
  );

export const getProjectColour = (labels: Label[]): string | null => {
  const [label] = labels
    .filter(isProjectLabel)
    .sort(
      (a, b) =>
        Number(isCatchAll(a)) - Number(isCatchAll(b)) ||
        a.name.localeCompare(b.name),
    );
  return label ? (label.colourCode ?? FALLBACK_DOT_COLOUR) : null;
};

export const getDefaultProjectColour = (boardLabels: Label[]): string | null =>
  getProjectColour(boardLabels.filter(isCatchAll));
