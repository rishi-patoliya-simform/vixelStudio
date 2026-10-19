import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Strings } from '../../constants';
import { useTheme } from '../../hooks';
import { Pressable } from '../pressable';
import { Text } from '../text';
import styleSheet from './BookBarStyles';
import type { BookBarProps } from './BookBarTypes';

/**
 * Pinned bottom bar of a detail screen: price per person on the left, the Book now pill on the right.
 * Presentational only: the screen owns the press handler.
 * @param {BookBarProps} props - Price text, press handler and test id prefix.
 * @returns {React.ReactElement} A React Element.
 */
const BookBar = ({ price, onBookPress, testID = 'book-bar' }: BookBarProps): React.ReactElement => {
  const { styles } = useTheme(styleSheet);
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[styles.bar, { paddingBottom: styles.bar.paddingBottom + insets.bottom }]}
      testID={`${testID}.bar`}
    >
      <Text
        variant="label20Bold"
        accessibilityLabel={`${price}${Strings.BookBar.perPerson}`}
        testID={`${testID}.price`}
      >
        {price}
        <Text variant="body16" color="textSecondary">
          {Strings.BookBar.perPerson}
        </Text>
      </Text>
      <Pressable
        style={styles.button}
        pressScale={0.97}
        accessibilityRole="button"
        accessibilityLabel={Strings.BookBar.bookNow}
        testID={`${testID}.bookNow`}
        onPress={onBookPress}
      >
        <Text variant="button" color="onPrimary">
          {Strings.BookBar.bookNow}
        </Text>
      </Pressable>
    </View>
  );
};

export default BookBar;
BookBar.displayName = 'BookBar';
