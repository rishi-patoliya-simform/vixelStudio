import React from 'react';
import { Animated, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Pressable } from '../../../components';
import { Strings } from '../../../constants';
import { useTheme } from '../../../hooks';
import { spacing } from '../../../theme';
import styleSheet from './AvaMitchellSheetStyles';
import { LogoutButton, ProfileHeader, ProfileMenu } from './components';
import useAvaMitchellSheet from './useAvaMitchellSheet';

/**
 * AvaMitchellSheet (sheet, transparentModal): the profile sheet over the Explore modal.
 * Own slide-up panel with a fading backdrop; swipe down, backdrop tap and Android back close it.
 * @returns {React.ReactElement} A React element.
 */
const AvaMitchellSheetScreen: React.FC = (): React.ReactElement => {
  const { styles } = useTheme(styleSheet);
  const { bottom } = useSafeAreaInsets();
  const sheet = useAvaMitchellSheet();

  return (
    <View
      style={styles.screen}
      testID="screen.AvaMitchellSheet"
      accessibilityLabel={Strings.Routes.avaMitchellSheet}
    >
      <Animated.View
        pointerEvents="none"
        style={[styles.backdrop, { opacity: sheet.backdropOpacity }]}
      />
      {/* sits in the flow above the panel, so its centre is on the visible backdrop (a full-screen one was centred under the panel) */}
      <Pressable
        style={styles.backdropPress}
        accessibilityLabel={Strings.AvaMitchell.closeSheet}
        hitSlop={0}
        onPress={sheet.close}
      />
      <Animated.View
        style={[
          styles.panel,
          { paddingBottom: spacing.s24 + bottom, transform: [{ translateY: sheet.translateY }] }
        ]}
        {...sheet.panHandlers}
      >
        <ProfileHeader />
        <ProfileMenu
          isDarkAppearance={sheet.isDarkAppearance}
          isNotificationsOn={sheet.isNotificationsOn}
          onToggleDarkAppearance={sheet.toggleDarkAppearance}
          onToggleNotifications={sheet.toggleNotifications}
        />
        <LogoutButton onPress={sheet.logOut} />
      </Animated.View>
    </View>
  );
};

export default AvaMitchellSheetScreen;
AvaMitchellSheetScreen.displayName = 'AvaMitchellSheetScreen';
