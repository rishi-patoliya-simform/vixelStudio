import React from 'react';
import { View } from 'react-native';
import { Pressable, Text } from '../../../../components';
import { Strings } from '../../../../constants';
import { useTheme } from '../../../../hooks';
import styleSheet from './LogoutButtonStyles';
import type { LogoutButtonProps } from './LogoutButtonTypes';

/**
 * The full width "Log out" secondary pill (danger text on a ringed surface).
 * @param {LogoutButtonProps} props - the props of the button.
 * @returns {React.ReactElement} A React element.
 */
const LogoutButton: React.FC<LogoutButtonProps> = ({ onPress }): React.ReactElement => {
  const { styles } = useTheme(styleSheet);

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.button}
        pressScale={0.97}
        guardMs={600}
        accessibilityLabel={Strings.AvaMitchell.logOut}
        testID="AvaMitchellSheet.logOut"
        onPress={onPress}
      >
        <Text variant="button" color="danger">
          {Strings.AvaMitchell.logOut}
        </Text>
      </Pressable>
    </View>
  );
};

export default LogoutButton;
LogoutButton.displayName = 'LogoutButton';
