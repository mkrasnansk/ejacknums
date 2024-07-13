import { useAssets } from "expo-asset";
import { useEffect, useRef, useState } from "react";
import { Animated, StatusBar, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

import "../../src/global.css";
import { persistor, store } from "../../src/store/store";
import { supabase } from "../../src/utils/supabase";
import MainLayout from "../../src/components/MainLayout";

const TabsLayout = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <SafeAreaProvider>
          <MainLayout />
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
};

export default TabsLayout;
