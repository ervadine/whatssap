import { useState } from "react";
import { StyleSheet } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

import { AppLoading, useLoadApp } from "./utils/AppLoading";
import { useLoadFonts } from "./font/AppFont";
import AppNavigator from "./navigation/AppNavigator";

export default function App() {
  const [appIsLoaded, setAppIsLoaded] = useState(true);

  // Load fonts
  useLoadFonts(setAppIsLoaded);

  // Handle splash screen hide when ready
  const onLayout = useLoadApp(appIsLoaded);

  return (
    <SafeAreaProvider style={styles.container}>
      <SafeAreaView style={styles.container} onLayout={onLayout}>
        <StatusBar style="auto" />
        <AppLoading appIsLoaded={appIsLoaded}>
          <AppNavigator />
        </AppLoading>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
