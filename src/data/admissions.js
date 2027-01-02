// Example locations for this portfolio demo; they are not verified school branches.
export const cityOptions = [
  { key: "gujranwala", label: "Gujranwala" },
  { key: "lahore", label: "Lahore" },
  { key: "sialkot", label: "Sialkot" },
  { key: "islamabad", label: "Islamabad" },
  { key: "faisalabad", label: "Faisalabad" },
];
export const campusOptions = Object.fromEntries(
  cityOptions.map(({ key, label }) => [
    key,
    [
      { key: `${key}-campus-a`, label: `${label} Campus A (sample)` },
      { key: `${key}-campus-b`, label: `${label} Campus B (sample)` },
    ],
  ]),
);
export const classOptions = [
  "Playgroup",
  "Nursery",
  "Prep",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
];
