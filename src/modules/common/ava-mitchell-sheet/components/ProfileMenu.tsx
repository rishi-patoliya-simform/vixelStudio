import React from 'react';
import { View } from 'react-native';
import { Strings } from '../../../../constants';
import { useTheme } from '../../../../hooks';
import MenuRow from './MenuRow';
import styleSheet from './ProfileMenuStyles';
import type { ProfileMenuProps } from './ProfileMenuTypes';

/**
 * The profile menu card: Saved, Notifications (switch) and Dark appearance (switch) rows.
 * @param {ProfileMenuProps} props - switch states and handlers.
 * @returns {React.ReactElement} A React element.
 */
const ProfileMenu: React.FC<ProfileMenuProps> = ({
  isDarkAppearance,
  isNotificationsOn,
  onToggleDarkAppearance,
  onToggleNotifications
}): React.ReactElement => {
  const { styles } = useTheme(styleSheet);

  return (
    <View style={styles.card}>
      <MenuRow
        icon="heart"
        title={Strings.AvaMitchell.saved}
        subtitle={Strings.AvaMitchell.savedCount}
      />
      <MenuRow
        hasTopBorder
        icon="bell"
        title={Strings.AvaMitchell.notifications}
        subtitle={Strings.AvaMitchell.notificationsHint}
        isOn={isNotificationsOn}
        switchTestID="AvaMitchellSheet.control25"
        onToggle={onToggleNotifications}
      />
      <MenuRow
        hasTopBorder
        icon="moon"
        title={Strings.AvaMitchell.darkAppearance}
        isOn={isDarkAppearance}
        switchTestID="AvaMitchellSheet.control33"
        onToggle={onToggleDarkAppearance}
      />
    </View>
  );
};

export default ProfileMenu;
ProfileMenu.displayName = 'ProfileMenu';
