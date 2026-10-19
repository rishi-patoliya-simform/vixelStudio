import React from 'react';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Pressable, Icon, Text } from '../../../components';
import { Strings } from '../../../constants';
import { useTheme } from '../../../hooks';
import { BrandMark, LoginBanner, LoginButton, LoginField, LoginHint } from './components';
import useWelcomeBack from './useWelcomeBack';
import styleSheet from './WelcomeBackStyles';

/**
 * WelcomeBack (screen, stack): the log in form.
 * @returns {React.ReactElement} A React element.
 */
const WelcomeBackScreen: React.FC = (): React.ReactElement => {
  const { styles } = useTheme(styleSheet);
  const insets = useSafeAreaInsets();
  const form = useWelcomeBack();

  return (
    <KeyboardAwareScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        {
          paddingBottom: styles.content.paddingBottom + insets.bottom,
          paddingTop: styles.content.paddingTop + insets.top
        }
      ]}
      bottomOffset={40}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="interactive"
      showsVerticalScrollIndicator={false}
      testID="screen.WelcomeBack"
      accessibilityLabel={Strings.Routes.welcomeBack}
    >
      <BrandMark />
      <Text variant="heading34" style={styles.title} accessibilityRole="header">
        {Strings.WelcomeBack.title}
      </Text>
      <Text variant="body16" color="textSecondary" style={styles.subtitle}>
        {Strings.WelcomeBack.subtitle}
      </Text>
      {form.bannerMessage ? <LoginBanner message={form.bannerMessage} /> : null}
      <LoginField
        label={Strings.WelcomeBack.emailLabel}
        icon="mail"
        testID="WelcomeBack.email"
        placeholder={Strings.WelcomeBack.emailPlaceholder}
        value={form.values.email}
        error={form.getFieldError('email')}
        keyboardType="email-address"
        inputMode="email"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        textContentType="emailAddress"
        onLabelPress={() => form.focusField('email')}
        onChangeText={(text) => form.changeField('email', text)}
        onBlur={() => form.blurField('email')}
        {...form.getFieldProps('email')}
      />
      <LoginField
        label={Strings.WelcomeBack.passwordLabel}
        icon="lock"
        testID="WelcomeBack.password"
        placeholder={Strings.WelcomeBack.passwordPlaceholder}
        value={form.values.password}
        error={form.getFieldError('password')}
        secureTextEntry={!form.isPasswordVisible}
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="current-password"
        textContentType="password"
        trailing={(focused) => (
          <Pressable
            style={styles.eye}
            pressScale={0.9}
            hitSlop={6}
            accessibilityLabel={
              form.isPasswordVisible
                ? Strings.WelcomeBack.hidePassword
                : Strings.WelcomeBack.showPassword
            }
            accessibilityState={{ checked: form.isPasswordVisible }}
            testID="WelcomeBack.showPassword"
            onPress={form.togglePassword}
          >
            <Icon
              name={form.isPasswordVisible ? 'eyeOff' : 'eye'}
              size={20}
              color={focused ? 'primary' : 'textMuted'}
            />
          </Pressable>
        )}
        onLabelPress={() => form.focusField('password')}
        onChangeText={(text) => form.changeField('password', text)}
        onBlur={() => form.blurField('password')}
        {...form.getFieldProps('password')}
      />
      <LoginButton
        title={Strings.WelcomeBack.logIn}
        disabled={form.isLoginDisabled}
        loading={form.isLoading}
        testID="WelcomeBack.logIn"
        onPress={form.onSubmitPress}
      />
      <LoginHint />
    </KeyboardAwareScrollView>
  );
};

export default WelcomeBackScreen;
WelcomeBackScreen.displayName = 'WelcomeBackScreen';
