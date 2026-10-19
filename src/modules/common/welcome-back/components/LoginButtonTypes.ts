/**
 * Props of the LoginButton section.
 * @property {string} title - The label.
 * @property {boolean} [disabled] - Dims the button and ignores presses.
 * @property {boolean} [loading] - Shows the spinner instead of the label.
 * @property {string} testID - The testID.
 * @property {() => void} onPress - Called on press.
 */
export interface LoginButtonProps {
  title: string;
  disabled?: boolean;
  loading?: boolean;
  testID: string;
  onPress: () => void;
}
