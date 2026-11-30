import { Tabs } from 'expo-router';
import React, { type FC } from 'react';
import { Tabbar, type TabbarItem } from '../../../components';
import { Strings } from '../../../constants';
import { useTheme } from '../../../hooks';
import { Colors } from '../../../theme';

type TabBarProps = Parameters<NonNullable<React.ComponentProps<typeof Tabs>['tabBar']>>[0];

// keys are the route names; the testIDs stay on the ExploreModal prefix the test suite pins
const TABS: TabbarItem[] = [
  {
    key: 'explore-modal',
    label: Strings.Explore.tabHome,
    icon: 'home',
    testID: 'ExploreModal.home'
  },
  {
    key: 'ava-mitchell-sheet',
    label: Strings.Explore.tabProfile,
    icon: 'user',
    testID: 'ExploreModal.profile'
  }
];

/**
 * The app's tab bar: the shared Tabbar drawn for the Tabs navigator.
 * @param {TabBarProps} props - The navigator state and navigation.
 * @returns {React.ReactElement} The tab bar.
 */
const MainTabBar = ({ state, navigation }: TabBarProps): React.ReactElement => (
  <Tabbar
    tabs={TABS}
    activeKey={state.routes[state.index]?.name ?? 'explore-modal'}
    testID="ExploreModal.tabbar"
    onChange={(name) => navigation.navigate(name)}
  />
);

/**
 * The tabs: Home (ExploreModal) and Profile (AvaMitchellSheet), sharing one bottom tab bar.
 * @returns {React.ReactElement} The layout.
 */
const TabsLayout: FC = (): React.ReactElement => {
  const { theme } = useTheme();

  return (
    <Tabs
      tabBar={(props) => <MainTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: Colors[theme]?.background }
      }}
    >
      <Tabs.Screen name="explore-modal" />
      <Tabs.Screen name="ava-mitchell-sheet" />
    </Tabs>
  );
};

export default TabsLayout;
