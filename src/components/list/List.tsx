import React from 'react';
import { FlatList, type StyleProp, type ViewStyle } from 'react-native';
import type { ListProps } from './ListTypes';

const EMPTY_GROW: StyleProp<ViewStyle> = { flexGrow: 1 };

/**
 * The app's virtualized list (FlatList today; the engine is swapped in this one file).
 * Content grows (flexGrow) only while the list is empty, so empty states can center.
 * @param {ListProps<T>} props - FlatList props.
 * @returns {React.ReactElement} A React Element.
 */
const List = <T,>({
  data,
  contentContainerStyle,
  onEndReachedThreshold = 0.5,
  showsVerticalScrollIndicator = false,
  keyboardShouldPersistTaps = 'handled',
  ...rest
}: ListProps<T>) => {
  const isEmpty = !data || data.length === 0;
  return (
    <FlatList<T>
      data={data}
      contentContainerStyle={[isEmpty && EMPTY_GROW, contentContainerStyle]}
      showsVerticalScrollIndicator={showsVerticalScrollIndicator}
      keyboardShouldPersistTaps={keyboardShouldPersistTaps}
      onEndReachedThreshold={onEndReachedThreshold}
      {...rest}
    />
  );
};

export default List;
