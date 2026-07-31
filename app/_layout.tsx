import { useCallback, useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import { Stack, useRouter, useSegments } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import * as SplashScreen from "expo-splash-screen";
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";

import { useTheme, useThemeMode } from "@/hooks/useTheme";
import { useStoresReady } from "@/hooks/useStoresReady";
import { useAuthStore } from "@/store/authStore";
import { useOnboardingStore } from "@/store/onboardingStore";
import { ensureDemoDataSeeded } from "@/lib/appInit";
import { configureNotificationHandler } from "@/lib/notifications";
import { ToastHost } from "@/components/ui/Toast";

SplashScreen.preventAutoHideAsync().catch(() => {});

function AuthGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const segments = useSegments();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const completed = useOnboardingStore((s) => s.completed);

  useEffect(() => {
    const group = segments[0];
    const inAuthGroup = group === "(auth)";
    const inOnboardingGroup = group === "(onboarding)";

    if (!isAuthenticated && !inAuthGroup) {
      router.replace("/(auth)/login");
    } else if (isAuthenticated && !completed && !inOnboardingGroup) {
      router.replace("/(onboarding)");
    } else if (isAuthenticated && completed && (inAuthGroup || inOnboardingGroup)) {
      router.replace("/(tabs)");
    }
  }, [isAuthenticated, completed, segments, router]);

  return <>{children}</>;
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });
  const storesReady = useStoresReady();
  const theme = useTheme();
  const mode = useThemeMode();

  useEffect(() => {
    configureNotificationHandler();
  }, []);

  useEffect(() => {
    if (storesReady) ensureDemoDataSeeded();
  }, [storesReady]);

  const appReady = fontsLoaded && storesReady;

  const hideSplash = useCallback(async () => {
    if (appReady) {
      await SplashScreen.hideAsync().catch(() => {});
    }
  }, [appReady]);

  useEffect(() => {
    hideSplash();
  }, [hideSplash]);

  if (!appReady) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style={mode === "dark" ? "light" : "dark"} />
        <AuthGate>
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: theme.colors.background },
              animation: "slide_from_right",
            }}
          >
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="(onboarding)" />
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="document/[id]" />
            <Stack.Screen name="assistant" options={{ presentation: "modal" }} />
          </Stack>
        </AuthGate>
        <ToastHost />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
