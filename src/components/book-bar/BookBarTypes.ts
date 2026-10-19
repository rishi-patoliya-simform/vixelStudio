/**
 * Props of the BookBar component (pinned bottom bar: price per person and the Book now button).
 * @property {string} price - Formatted price shown on the left (for example "$132").
 * @property {() => void} onBookPress - Called when the Book now button is pressed.
 * @property {string} testID - Test id prefix: the bar is `<testID>.bar`, the price `<testID>.price`, the button `<testID>.bookNow`.
 */
export interface BookBarProps {
  price: string;
  onBookPress?: () => void;
  testID?: string;
}
