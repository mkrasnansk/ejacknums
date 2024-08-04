import { useAssets } from "expo-asset";
import { useEffect, useRef, useState } from "react";
import { Animated, StatusBar, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

import "../../global.css";
import { persistor, store } from "../../store/store";
import { supabase } from "../../utils/supabase";
import MainLayout from "../../components/MainLayout";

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
