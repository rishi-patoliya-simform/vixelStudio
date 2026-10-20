import React, { useState } from 'react';
import { View } from 'react-native';
import { Strings } from '../../constants';
import { useTheme } from '../../hooks';
import { Icon } from '../icon';
import { Pressable } from '../pressable';
import { TextInput } from '../text-input';
import styleSheet from './SearchStyles';
import { SearchDefaultProps } from './SearchTypes';
import type { SearchProps } from './SearchTypes';

/**
 * Search row: a rounded field with a leading search icon and a square filters button.
 * The field shows the mockup's focus ring (primary inset ring plus soft halo) and icon tint.
 * @param {SearchProps} props - the props for the search component.
 * @returns {React.ReactElement} A React Element.
 */
const Search: React.FC<SearchProps> = (props) => {
  const {
    value,
    onChangeText,
    onSubmit,
    onFocusChange,
    onFiltersPress,
    placeholder,
    customStyle,
    inputTestID,
    filtersTestID,
    testID = SearchDefaultProps.testID!,
    accessibilityLabel = Strings.Search.searchLabel,
    filtersAccessibilityLabel = Strings.Search.filtersLabel
  } = props;

  const { styles } = useTheme(styleSheet);
  const [focused, setFocused] = useState(false);

  return (
    <View style={[styles.row, customStyle]} testID={testID}>
      <View style={[styles.field, focused && styles.fieldFocused]}>
        <Icon name="search" size={20} color={focused ? 'primary' : 'textMuted'} />
        <TextInput
          style={styles.input}
          value={value}
          placeholder={placeholder}
          returnKeyType="search"
          inputMode="search"
          autoCorrect={false}
          accessibilityLabel={accessibilityLabel}
          testID={inputTestID ?? `${testID}.input`}
          onChangeText={onChangeText}
          onSubmitEditing={onSubmit}
          onFocus={() => {
            setFocused(true);
            onFocusChange?.(true);
          }}
          onBlur={() => {
            setFocused(false);
            onFocusChange?.(false);
          }}
        />
      </View>
      <Pressable
        style={styles.filters}
        pressScale={0.97}
        accessibilityLabel={filtersAccessibilityLabel}
        testID={filtersTestID ?? `${testID}.filters`}
        onPress={onFiltersPress}
      >
        <Icon name="filters" size={20} color="textPrimary" />
      </Pressable>
    </View>
  );
};

export default Search;
Search.displayName = 'Search';
