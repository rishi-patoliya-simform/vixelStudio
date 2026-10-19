import React from 'react';
import { View } from 'react-native';
import { Icon, Text } from '../../../../components';
import { useTheme } from '../../../../hooks';
import styleSheet from './MenuRowStyles';
import ToggleSwitch from './ToggleSwitch';
import type { MenuRowProps } from './MenuRowTypes';

/**
 * One row of the profile menu: icon tile, title with optional subtitle and an optional switch.
 * @param {MenuRowProps} props - the props of the row.
 * @returns {React.ReactElement} A React element.
 */
const MenuRow: React.FC<MenuRowProps> = ({
  icon,
  title,
  subtitle,
  hasTopBorder = false,
  isOn,
  switchTestID,
  onToggle
}): React.ReactElement => {
  const { styles } = useTheme(styleSheet);

  return (
    <View style={[styles.row, hasTopBorder && styles.topBorder]}>
      <View style={styles.iconTile}>
        <Icon name={icon} size={20} color="primary" />
      </View>
      <View style={styles.texts}>
        <Text variant="label15Bold">{title}</Text>
        {subtitle ? (
          <Text variant="body13" color="textSecondary">
            {subtitle}
          </Text>
        ) : null}
      </View>
      {isOn !== undefined && onToggle ? (
        <ToggleSwitch label={title} isOn={isOn} testID={switchTestID} onToggle={onToggle} />
      ) : null}
    </View>
  );
};

export default MenuRow;
MenuRow.displayName = 'MenuRow';
