import React from 'react';
import { View } from 'react-native';
import {
  Accordion,
  BookBar,
  DetailNav,
  Facts,
  Hero,
  ScrollView,
  Tag,
  Text
} from '../../../components';
import { Strings } from '../../../constants';
import { useTheme } from '../../../hooks';
import styleSheet from './FoodModalStyles';
import useFoodModal from './useFoodModal';

/**
 * FoodModal (modal, modal): the detail of a food experience with its cover, facts, details and booking bar.
 * @returns {React.ReactElement} A React element.
 */
const FoodModalScreen: React.FC = (): React.ReactElement => {
  const { styles } = useTheme(styleSheet);
  const detail = useFoodModal();
  const { experience } = detail;

  return (
    <View
      style={styles.screen}
      testID="screen.FoodModal"
      accessibilityLabel={Strings.Routes.foodModal}
    >
      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="never"
      >
        <Hero emoji={experience.emoji} colors={experience.gradient} testID="FoodModal.hero" />
        <View style={styles.body}>
          <Tag label={experience.category} testID="FoodModal.tag" />
          <Text variant="heading28" style={styles.title} accessibilityRole="header">
            {experience.title}
          </Text>
          <Text variant="body16" color="textSecondary">
            <Text variant="body16" color="sun">
              {'★'}
            </Text>
            {` ${detail.ratingText}`}
          </Text>
          <Facts items={detail.facts} style={styles.facts} testID="FoodModal.facts" />
          <Text variant="heading20Tight" style={styles.about} accessibilityRole="header">
            {Strings.ExperienceDetail.aboutTitle}
          </Text>
          <Text variant="body16Relaxed" color="textSecondary">
            {Strings.ExperienceDetail.aboutBody}
          </Text>
          <Accordion
            items={detail.accordionItems}
            defaultExpandedIds={detail.defaultExpandedIds}
            testID="FoodModal"
          />
        </View>
      </ScrollView>
      <DetailNav
        actionIcon="heart"
        backAccessibilityLabel={Strings.ExperienceDetail.back}
        actionAccessibilityLabel={
          detail.isSaved ? Strings.ExperienceDetail.saved : Strings.ExperienceDetail.save
        }
        isActive={detail.isSaved}
        testID="FoodModal"
        actionTestID="FoodModal.save"
        onBackPress={detail.onBackPress}
        onActionPress={detail.onSavePress}
      />
      <BookBar price={detail.priceText} testID="FoodModal" />
    </View>
  );
};

export default FoodModalScreen;
FoodModalScreen.displayName = 'FoodModalScreen';
