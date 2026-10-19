import { Redirect, SplashScreen } from 'expo-router';
import React, { useEffect } from 'react';
import { ROUTES } from '../constants';

/**
 * The App Component
 * Entry gate: the mockup's initial route is WelcomeBack (no auth guard in the navigation map).
 * @returns {React.ReactElement} A Redirect component to the initial screen.
 */
export default function App(): React.ReactElement {
  /**
   * Hide the splash screen once the component mounts so it does not flicker or stay blank.
   */
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return <Redirect href={ROUTES.WelcomeBack} />;
}
