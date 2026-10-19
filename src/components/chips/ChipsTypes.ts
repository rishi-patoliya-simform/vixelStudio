export interface ChipItem {
  /** Stable key of the chip, passed back on press. */
  id: string;
  label: string;
}

export interface ChipsProps {
  items: ChipItem[];
  /** Id of the selected chip (single select). */
  selectedId: string;
  onSelect: (id: string) => void;
  /** Prefix for chip testIDs: `<testID>.<id>`. */
  testID?: string;
}
