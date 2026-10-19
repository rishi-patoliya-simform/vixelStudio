import React, { useState } from 'react';
import { View } from 'react-native';
import { Search, Text } from '../../../../components';
import { Strings } from '../../../../constants';

/**
 * Gallery section for Search: empty (placeholder), filled, and interactive (tap to see the focus ring).
 * @returns {React.ReactElement} A React element.
 */
const SearchSection = (): React.ReactElement => {
  const [query, setQuery] = useState('');

  return (
    <View>
      <Text variant="heading20">{Strings.Gallery.search}</Text>
      <Search placeholder={Strings.Gallery.searchPlaceholder} testID="gallery.search.empty" />
      <Search
        value={Strings.Gallery.searchFilled}
        placeholder={Strings.Gallery.searchPlaceholder}
        testID="gallery.search.filled"
      />
      <Search
        value={query}
        placeholder={Strings.Gallery.searchPlaceholder}
        testID="gallery.search"
        onChangeText={setQuery}
      />
    </View>
  );
};

export default SearchSection;
