import React, { useState } from 'react';
import { View } from 'react-native';
import { KeyboardController, useKeyboardState } from 'react-native-keyboard-controller';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Chips,
  EmptyState,
  ErrorState,
  ExperienceList,
  Head,
  ScrollView,
  Search,
  SectionHeader,
  Tabbar,
  type ChipItem,
  type TabbarItem
} from '../../../components';
import { Strings } from '../../../constants';
import { useTheme } from '../../../hooks';
import { scale, spacing } from '../../../theme';
import { ExploreSkeleton, FeaturedCarousel } from './components';
import styleSheet from './ExploreModalStyles';
import { ALL_CATEGORY_ID } from './ExploreModalTypes';
import useExploreModal from './useExploreModal';

const TEST_ID = 'ExploreModal';

const CATEGORY_CHIPS: ChipItem[] = [
  { id: ALL_CATEGORY_ID, label: Strings.Explore.allId },
  { id: 'adventure', label: Strings.Explore.adventure },
  { id: 'food', label: Strings.Explore.food },
  { id: 'nature', label: Strings.Explore.nature },
  { id: 'wellness', label: Strings.Explore.wellness }
];

const TABS: TabbarItem[] = [
  { key: 'home', label: Strings.Explore.tabHome, icon: 'home', testID: `${TEST_ID}.home` },
  { key: 'profile', label: Strings.Explore.tabProfile, icon: 'user', testID: `${TEST_ID}.profile` }
];

/**
 * ExploreModal (modal, modal): the home of the app. A pinned header, search and category chips
 * over a scrolling featured carousel and experience list, with a bottom tab bar.
 * @returns {React.ReactElement} A React element.
 */
const ExploreModalScreen: React.FC = (): React.ReactElement => {
  const { styles } = useTheme(styleSheet);
  const insets = useSafeAreaInsets();
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  // the global keyboard state can stay "visible" when the screen opens over the login keyboard:
  // only the screen's own search field may lift the layout and hide the tab bar
  const isKeyboardVisible = useKeyboardState((state) => state.isVisible) && isSearchFocused;
  const keyboardHeight = useKeyboardState((state) => state.height);
  const explore = useExploreModal();
  // Tabbar: top s6 + 54 tab + bottom s4 + home-indicator inset
  const tabBarHeight = spacing.s6 + scale(54) + spacing.s4 + insets.bottom;
  const listContentStyle = { paddingBottom: isKeyboardVisible ? 0 : tabBarHeight };

  let content: React.ReactElement;
  if (explore.view === 'error') {
    content = (
      <ErrorState
        title={Strings.Explore.errorTitle}
        message={Strings.Explore.errorMessage}
        actionLabel={Strings.Explore.retry}
        testID={`${TEST_ID}.error`}
        onAction={explore.onRetry}
      />
    );
  } else {
    content = (
      <ScrollView
        // the tab bar floats over the content: keep the last card scrollable above it
        contentContainerStyle={listContentStyle}
        style={styles.scroll}
        // dismiss through keyboard-controller so its keyboard state (tab bar, padding) updates
        onScrollBeginDrag={() => KeyboardController.dismiss()}
      >
        {explore.view === 'loading' ? (
          <ExploreSkeleton />
        ) : (
          <>
            <FeaturedCarousel
              items={explore.featuredItems}
              testID={TEST_ID}
              onItemPress={explore.onExperiencePress}
            />
            <SectionHeader
              title={Strings.Explore.sectionTitle}
              meta={explore.view === 'content' ? explore.foundText : undefined}
              testID={`${TEST_ID}.section`}
            />
            {explore.view === 'content' ? (
              <ExperienceList
                items={explore.listItems}
                testID={`${TEST_ID}.list`}
                onItemPress={explore.onExperiencePress}
              />
            ) : (
              <EmptyState
                title={
                  explore.view === 'empty'
                    ? Strings.Explore.emptyTitle
                    : Strings.Explore.noMatchesTitle
                }
                message={
                  explore.view === 'empty'
                    ? Strings.Explore.emptyMessage
                    : Strings.Explore.noMatchesMessage
                }
                testID={`${TEST_ID}.empty`}
                actionLabel={explore.view === 'empty' ? Strings.Explore.retry : undefined}
                onAction={explore.view === 'empty' ? explore.onRetry : undefined}
              />
            )}
          </>
        )}
      </ScrollView>
    );
  }

  return (
    <View
      style={[styles.screen, isKeyboardVisible && { paddingBottom: keyboardHeight }]}
      testID="screen.ExploreModal"
      accessibilityLabel={Strings.Routes.exploreModal}
    >
      <Head
        eyebrow={Strings.Explore.greeting}
        title={Strings.Routes.exploreModal}
        initials={Strings.AvaMitchell.initials}
        // the top safe-area inset replaces the mockup's drawn status bar
        style={{ paddingTop: insets.top + spacing.s10 }}
        testID={`${TEST_ID}.head`}
      />
      <Search
        value={explore.query}
        placeholder={Strings.Explore.searchPlaceholder}
        customStyle={styles.search}
        testID={`${TEST_ID}.search`}
        inputTestID={`${TEST_ID}.searchInput`}
        filtersTestID={`${TEST_ID}.filters`}
        onChangeText={explore.onQueryChange}
        onFocusChange={setIsSearchFocused}
      />
      <View>
        <Chips
          items={CATEGORY_CHIPS}
          selectedId={explore.categoryId}
          testID={TEST_ID}
          onSelect={explore.onCategorySelect}
        />
      </View>
      {content}
      {isKeyboardVisible ? null : (
        <Tabbar
          tabs={TABS}
          activeKey="home"
          testID={`${TEST_ID}.tabbar`}
          onChange={explore.onTabChange}
        />
      )}
    </View>
  );
};

export default ExploreModalScreen;
ExploreModalScreen.displayName = 'ExploreModalScreen';
