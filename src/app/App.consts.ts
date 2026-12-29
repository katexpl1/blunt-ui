export interface AccentPreset {
  name: string;
  accent: string;
  accentHover: string;
  accentActive: string;
  accentSubtle: string;
  ring: string;
}

export const ACCENTS: AccentPreset[] = [
  {
    name: "Grape",
    accent: "#7c4bd6",
    accentHover: "#6a3dc0",
    accentActive: "#5932a1",
    accentSubtle: "#eee6fb",
    ring: "rgba(124, 75, 214, 0.28)",
  },
  {
    name: "Coral",
    accent: "#eb5b3c",
    accentHover: "#d6482c",
    accentActive: "#be3c22",
    accentSubtle: "#fbe4dc",
    ring: "rgba(235, 91, 60, 0.3)",
  },
  {
    name: "Cobalt",
    accent: "#2f52e0",
    accentHover: "#2442c4",
    accentActive: "#1d37a3",
    accentSubtle: "#e4e9fb",
    ring: "rgba(47, 82, 224, 0.28)",
  },
  {
    name: "Moss",
    accent: "#2f8f5b",
    accentHover: "#277a4d",
    accentActive: "#1f633f",
    accentSubtle: "#e0f3e8",
    ring: "rgba(47, 143, 91, 0.28)",
  },
];

export const SELECT_OPTIONS = [
  { value: "button", label: "Button" },
  { value: "table", label: "Table" },
  { value: "datepicker", label: "DatePicker" },
  { value: "toast", label: "Toast" },
];
