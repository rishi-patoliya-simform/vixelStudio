import React, { useRef, useState } from 'react';
import {
  useWindowDimensions,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent
} from 'react-native';
import { LinearGradient, List, Pressable, Text } from '../../../../components';
import { Strings } from '../../../../constants';
import { useTheme } from '../../../../hooks';
import { Colors, spacing } from '../../../../theme';
import styleSheet from './FeaturedCarouselStyles';
import type { FeaturedCarouselProps } from './FeaturedCarouselTypes';
import type { ExperienceItem, ListRef } from '../../../../components';

/**
 * Horizontal snapping carousel of the featured experiences with a dots indicator.
 * @param {FeaturedCarouselProps} props - The slides, press handler and testID prefix.
 * @returns {React.ReactElement} A React element.
 */
const FeaturedCarousel: React.FC<FeaturedCarouselProps> = ({ items, onItemPress, testID }) => {
  const { styles } = useTheme(styleSheet);
  const { width } = useWindowDimensions();
  const listRef = useRef<ListRef<ExperienceItem>>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const cardWidth = width - spacing.s20 * 2;
  const step = cardWidth + spacing.s12;

  /**
   * Tracks the slide nearest to the scroll position for the dots.
   * @param {NativeSyntheticEvent<NativeScrollEvent>} event - The scroll event.
   * @returns {void}
   */
  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    setActiveIndex(Math.round(event.nativeEvent.contentOffset.x / step));
  };

  /**
   * Renders one featured slide.
   * @param {{ item: ExperienceItem }} info - The list item info.
   * @returns {React.ReactElement} The slide.
   */
  const renderItem = ({ item }: { item: ExperienceItem }) => (
    <Pressable
      accessibilityLabel={`${item.title}, ${item.location}, ${item.price}`}
      accessibilityRole="button"
      style={[styles.card, { width: cardWidth }]}
      testID={`${testID}.feature.${item.id}`}
      onPress={() => onItemPress(item.id)}
    >
      <LinearGradient
        // 150deg approximated top-left to bottom-right
        colors={[Colors.light[item.gradient[0]], Colors.light[item.gradient[1]]]}
        end={{ x: 0.75, y: 1 }}
        start={{ x: 0.25, y: 0 }}
        style={styles.fill}
      />
      <Text variant="emoji56" style={styles.emoji} importantForAccessibility="no">
        {item.emoji}
      </Text>
      <LinearGradient
        // mockup .feat::after: transparent at 35% to the photo scrim at the bottom
        colors={[Colors.light.transparentBlack, Colors.light.photoScrim]}
        locations={[0.35, 1]}
        style={styles.fill}
      />
      <View style={styles.texts}>
        <Text variant="heading20" color="white" style={styles.title}>
          {item.title}
        </Text>
        <Text variant="caption135Semi" color="white">
          {`${item.location}, ${item.price}`}
        </Text>
      </View>
    </Pressable>
  );

  return (
    <View accessibilityLabel={Strings.Explore.featuredLabel}>
      <List
        horizontal
        disableIntervalMomentum
        ref={listRef}
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.content}
        decelerationRate="fast"
        scrollEventThrottle={16}
        showsHorizontalScrollIndicator={false}
        snapToInterval={step}
        onScroll={onScroll}
      />
      <View style={styles.dots}>
        {items.map((item, index) => (
          <Pressable
            key={item.id}
            accessibilityLabel={`${Strings.Explore.slideLabel} ${index + 1}`}
            accessibilityRole="button"
            accessibilityState={{ selected: index === activeIndex }}
            hitSlop={12}
            style={[styles.dot, index === activeIndex && styles.dotActive]}
            testID={`${testID}.slide${index + 1}`}
            onPress={() => listRef.current?.scrollToOffset({ offset: index * step })}
          />
        ))}
      </View>
    </View>
  );
};

export default FeaturedCarousel;
FeaturedCarousel.displayName = 'FeaturedCarousel';
