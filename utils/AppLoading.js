import { useCallback, useEffect } from "react";
import * as SplashScreen from "expo-splash-screen";

// Prevent splash screen from auto-hiding until fonts are loaded
SplashScreen.preventAutoHideAsync().catch(() => {});

export const useLoadApp = (appIsLoaded) => {
  return useCallback(async () => {
    if (appIsLoaded) {
      await SplashScreen.hideAsync();
    }
  }, [appIsLoaded]);
};

// Wrapper for children (like old AppLoading)
export const AppLoading = ({ appIsLoaded, children }) => {
  const onLayout = useLoadApp(appIsLoaded);

  if (!appIsLoaded) return null;

  return typeof children === "function" ? children(onLayout) : children;
};
