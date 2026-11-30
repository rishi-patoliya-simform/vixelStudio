import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScrollView } from '../../../components';
import { Strings } from '../../../constants';
import { useTheme } from '../../../hooks';
import { scale, spacing } from '../../../theme';
import styleSheet from './AvaMitchellSheetStyles';
import { LogoutButton, ProfileHeader, ProfileMenu } from './components';
import useAvaMitchellSheet from './useAvaMitchellSheet';

/**
 * AvaMitchellSheet (Profile tab): the profile screen. Avatar, name and email, the settings menu
 * and Log out; the tabs layout draws the tab bar.
 * @returns {React.ReactElement} A React element.
 */
const AvaMitchellSheetScreen: React.FC = (): React.ReactElement => {
  const { styles } = useTheme(styleSheet);
  const insets = useSafeAreaInsets();
  const profile = useAvaMitchellSheet();
  // the tab bar floats over the content: top s6 + 54 tab + bottom s4 + home-indicator inset
  const tabBarHeight = spacing.s6 + scale(54) + spacing.s4 + insets.bottom;
  const contentStyle = { paddingBottom: spacing.s24 + tabBarHeight, paddingTop: insets.top };

  return (
    <View
      style={styles.screen}
      testID="screen.AvaMitchellSheet"
      accessibilityLabel={Strings.Routes.avaMitchellSheet}
    >
      <ScrollView contentContainerStyle={contentStyle}>
        <ProfileHeader />
        <ProfileMenu
          isDarkAppearance={profile.isDarkAppearance}
          isNotificationsOn={profile.isNotificationsOn}
          onToggleDarkAppearance={profile.toggleDarkAppearance}
          onToggleNotifications={profile.toggleNotifications}
        />
        <LogoutButton onPress={profile.logOut} />
      </ScrollView>
    </View>
  );
};

export default AvaMitchellSheetScreen;
AvaMitchellSheetScreen.displayName = 'AvaMitchellSheetScreen';
