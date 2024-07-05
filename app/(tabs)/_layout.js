import { Tabs } from "expo-router";
import { ImageBackground, StatusBar, StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import IconComponent from "../../src/components/IconComponent";
import { useAssets } from "expo-asset";
import { useEffect, useState } from "react";
import { PersistGate } from "redux-persist/integration/react";
import { Provider } from "react-redux";
import { persistor, store } from "../../src/store/store";
import "../../global.css";

const image = { uri: "../../assets/bg1.svg" };
const TabsLayout = () => {
  const [assets] = useAssets([require("../../assets/bg1.svg")]);
  const [imgSrc, setImgSrc] = useState(null);
  useEffect(() => {
    assets && setImgSrc(assets[0]);
  }, [assets]);

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <SafeAreaProvider>
          <View className="flex flex-col h-full">
              <Tabs
                screenOptions={{
                  tabBarActiveTintColor: "#8cd0f7",
                  tabBarInactiveTintColor: "#3aa2df",
                  headerShown: false,
                  tabBarStyle: {
                    height: 60,
                    backgroundColor: "#265b97",
                  },
                  tabBarLabelStyle: {
                    fontSize: 13,
                    fontWeight: "bold",
                    marginBottom: 10,
                    lineHeight: 25,
                  },
                }}
              >
                <Tabs.Screen
                  name="nums"
                  options={{
                    tabBarLabel: "EuroJackpot",
                    title: "EuroJackpot",
                    tabBarIcon: (color) => (
                      <IconComponent
                        name="faChessKnight"
                        size={22}
                        color={color.color}
                        cls={"p-3 bg-primary rounded-full"}
                      />
                    ),
                  }}
                />
                <Tabs.Screen
                  name="historia"
                  options={{
                    tabBarLabel: "Historia",
                    title: "Historia",
                    tabBarIcon: (color) => (
                      <IconComponent
                        name="faChartBar"
                        size={22}
                        color={color.color}
                        cls={"p-3 bg-primary rounded-full"}
                      />
                    ),
                  }}
                />
                <Tabs.Screen
                  name="dev"
                  options={{
                    tabBarLabel: "Dev",
                    title: "Develop by",
                    tabBarIcon: (color) => (
                      <IconComponent
                        name="faLightbulb"
                        size={22}
                        color={color.color}
                        cls={"p-3 bg-primary rounded-full"}
                      />
                    ),
                  }}
                />
              </Tabs>
              <StatusBar backgroundColor="var(--basic-base)" />
          </View>
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
};

export default TabsLayout;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    flex: 1,
    justifyContent: "center",
    zIndex: 3000,
  },
});
