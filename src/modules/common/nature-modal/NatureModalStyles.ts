import { StyleSheet } from 'react-native';
import { Colors, radii, spacing, type ThemeMode } from '../../../theme';

/**
 * Styles of the NatureModal screen.
 * @param {ThemeMode} theme - the theme.
 * @returns {StyleSheet} the styles.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    about: {
      marginBottom: spacing.s8
    },
    accordion: {
      marginTop: spacing.s20
    },
    body: {
      backgroundColor: Colors[theme]?.background,
      borderTopLeftRadius: radii.r28,
      borderTopRightRadius: radii.r28,
      marginTop: -spacing.s24,
      paddingHorizontal: spacing.s20,
      paddingVertical: spacing.s24
    },
    facts: {
      marginBottom: spacing.s14,
      marginTop: spacing.s14
    },
    screen: {
      backgroundColor: Colors[theme]?.background,
      flex: 1
    },
    scroll: {
      flex: 1
    },
    tag: {
      alignSelf: 'flex-start'
    },
    title: {
      marginBottom: spacing.s8,
      marginTop: spacing.s12
    }
  });

export default styles;
