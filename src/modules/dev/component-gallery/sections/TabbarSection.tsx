import React, { useState } from 'react';
import { View } from 'react-native';
import { Tabbar, Text, type TabbarItem } from '../../../../components';
import { scale } from '../../../../theme';

const TABS: TabbarItem[] = [
  { key: 'home', label: 'Home', icon: 'home' },
  { key: 'profile', label: 'Profile', icon: 'user' }
];

const FRAME = { height: scale(120), marginTop: scale(8) };

/**
 * Gallery section of the Tabbar: each tab selected, interactive.
 * @returns {React.ReactElement} A React element.
 */
const TabbarSection = () => {
  const [active, setActive] = useState('home');
  return (
    <View>
      <Text variant="heading20">Tabbar</Text>
      <View style={FRAME}>
        <Tabbar tabs={TABS} activeKey="home" testID="gallery.tabbar.home" />
      </View>
      <View style={FRAME}>
        <Tabbar tabs={TABS} activeKey="profile" testID="gallery.tabbar.profile" />
      </View>
      <View style={FRAME}>
        <Tabbar tabs={TABS} activeKey={active} testID="gallery.tabbar" onChange={setActive} />
      </View>
    </View>
  );
};

export default TabbarSection;
