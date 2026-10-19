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
import styleSheet from './NatureModalStyles';
import useNatureModal from './useNatureModal';

/**
 * NatureModal (modal, modal): experience detail with a cover, facts, about text, accordion and a
 * pinned Book now bar.
 * @returns {React.ReactElement} A React element.
 */
const NatureModalScreen: React.FC = (): React.ReactElement => {
  const { styles } = useTheme(styleSheet);
  const detail = useNatureModal();
  const { experience } = detail;

  return (
    <View
      style={styles.screen}
      testID="screen.NatureModal"
      accessibilityLabel={Strings.Routes.natureModal}
    >
      <ScrollView style={styles.scroll} bounces={false}>
        <Hero emoji={experience.emoji} colors={experience.gradient} testID="NatureModal.hero" />
        <View style={styles.body}>
          <Tag label={experience.category} style={styles.tag} testID="NatureModal.tag" />
          <Text variant="heading28" style={styles.title} accessibilityRole="header">
            {experience.title}
          </Text>
          <Text variant="body16" color="textSecondary">
            <Text variant="body16" color="sun">
              {'★ '}
            </Text>
            {detail.ratingText}
          </Text>
          <Facts items={detail.facts} style={styles.facts} testID="NatureModal.facts" />
          <Text variant="heading20Tight" style={styles.about} accessibilityRole="header">
            {Strings.ExperienceDetail.aboutTitle}
          </Text>
          <Text variant="body16Relaxed" color="textSecondary">
            {Strings.ExperienceDetail.aboutBody}
          </Text>
          <Accordion
            items={detail.accordionItems}
            defaultExpandedIds={['whatSIncluded']}
            style={styles.accordion}
            testID="NatureModal"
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
        testID="NatureModal"
        actionTestID="NatureModal.save"
        onBackPress={detail.onBackPress}
        onActionPress={detail.onSavePress}
      />
      <BookBar price={detail.priceText} testID="NatureModal" />
    </View>
  );
};

export default NatureModalScreen;
NatureModalScreen.displayName = 'NatureModalScreen';
