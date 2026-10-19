export interface ToggleSwitchProps {
  isOn: boolean;
  /** Accessibility label (the row title). */
  label: string;
  testID?: string;
  onToggle: () => void;
}
