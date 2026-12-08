import React, { useCallback, useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import mobileAds from 'react-native-google-mobile-ads';
import * as Network from 'expo-network';

import i18n, { shouldRestartForDirection } from './src/i18n';
import { useTranslation } from 'react-i18next';
import { LaunchActivity } from './src/utils/nativeModules';
import { initializeMMKV } from './src/storage/mmkvInstance';
import { BillingStorage } from './src/storage/BillingStorage';
import { gatherAdConsent } from './src/services/AdConsent';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import { Typography } from './src/utils/theme';
import { SnippetProvider } from './src/context/SnippetContext';
import { BillingProvider } from './src/context/BillingContext';
import { LockProvider } from './src/context/LockContext';
import { HomeScreen } from './src/screens/HomeScreen';
import { NoInternetScreen } from './src/screens/NoInternetScreen';

SplashScreen.preventAutoHideAsync();

type AppBootState = 'loading' | 'ready' | 'error' | 'no-internet';

export default function App() {
  const [bootState, setBootState] = useState<AppBootState>('loading');
  const [bootError, setBootError] = useState<string | null>(null);

  const checkAndBoot = useCallback(async (hideSplash: boolean) => {
    try {
      await mobileAds().setRequestConfiguration({
        testDeviceIdentifiers: ['5ba37d84a53441d75062e74d6f692218'],
      });
      // Arabic needs a right-to-left layout, which React Native only applies
      // at startup. If the direction is wrong, restart once.
      if (shouldRestartForDirection()) {
        LaunchActivity.restartApp();
        return;
      }

      await initializeMMKV();

      const adsRemoved = BillingStorage.getIsAdsRemoved();
      if (!adsRemoved) {
        const state = await Network.getNetworkStateAsync();
        if (!state.isInternetReachable) {
          setBootState('no-internet');
          return;
        }
        // EU/UK consent (Google UMP) must come before any ad request.
        if (await gatherAdConsent()) void mobileAds().initialize();
      }

      setBootState('ready');
    } catch (err) {
      setBootError(
        err instanceof Error ? err.message : i18n.t('boot.failedDefault'),
      );
      setBootState('error');
    } finally {
      if (hideSplash) await SplashScreen.hideAsync();
    }
  }, []);

  useEffect(() => {
    void checkAndBoot(true);
  }, [checkAndBoot]);

  const handleRetry = useCallback(() => {
    setBootState('loading');
    void checkAndBoot(false);
  }, [checkAndBoot]);

  if (bootState === 'loading') {
    return null;
  }

  if (bootState === 'no-internet') {
    return (
      <ThemeProvider>
        <StatusBar style="auto" />
        <NoInternetScreen onRetry={handleRetry} />
      </ThemeProvider>
    );
  }

  if (bootState === 'error') {
    return (
      <ThemeProvider>
        <StatusBar style="auto" />
        <BootError message={bootError} />
      </ThemeProvider>
    );
  }

  return (
    <GestureHandlerRootView style={styles.flex}>
      <SafeAreaProvider>
        <ThemeProvider>
          <BillingProvider>
            <SnippetProvider>
              <LockProvider>
                <StatusBar style="auto" />
                <HomeScreen />
              </LockProvider>
            </SnippetProvider>
          </BillingProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

function BootError({ message }: { message: string | null }) {
  const { colors } = useTheme();
  const { t } = useTranslation();
  return (
    <View style={[styles.errorRoot, { backgroundColor: colors.surface }]}>
      <Text style={[Typography.headlineSmall, { color: colors.error }]}>{t('boot.failedTitle')}</Text>
      <Text style={[Typography.bodyMedium, styles.errorBody, { color: colors.onSurfaceVariant }]}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  errorRoot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    gap: 12,
  },
  errorBody: {
    textAlign: 'center',
  },
});
