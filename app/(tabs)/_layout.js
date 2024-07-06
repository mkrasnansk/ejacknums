import { Tabs } from "expo-router";
import {
  ImageBackground,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import IconComponent from "../../src/components/IconComponent";
import { useAssets } from "expo-asset";
import { useEffect, useState } from "react";
import { PersistGate } from "redux-persist/integration/react";
import { Provider } from "react-redux";
import { persistor, store } from "../../src/store/store";
import "../../src/global.css";
import { cn } from "../../src/helpers/utils";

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
          <View className="flex flex-col h-full relative">
            <View className="bg-basic-base  w-[1650] rounded-full h-[1500] absolute -left-[600] -bottom-[1428] z-20"></View>
            {/* <View className="bg-basic-base  w-full rounded-full h-24 absolute right-2/3 bottom-0 z-20">
              <Text className="text-basic-base font-bold  text-xl font-sans absolute left-full">
                Terazky
              </Text>
            </View> */}
            <Tabs
              screenOptions={{
                tabBarActiveTintColor: "#8cd0f7",
                tabBarInactiveTintColor: "#3aa2df",
                headerShown: false,
                tabBarStyle: {
                  height: 60,
                  backgroundColor: "#5a6472",
                  padding: 10,
                  zIndex: 3000,
                  borderTopColor: "#5a6472",
                  elevation: 0,
                  borderRadius: 30,
                },
              }}
            >
              <Tabs.Screen
                className=""
                name="nums"
                options={{
                  tabBarLabel: ({ focused }) => (
                    <Text
                      className={cn(
                        focused ? "text-[#8cd0f7] " : "text-[#3aa2df]",
                        "mb-2 z-50"
                      )}
                    >
                      EuroJackpot
                    </Text>
                  ),
                  title: "EuroJackpot",
                  tabBarIcon: (color) => (
                    <IconComponent
                      name="faTrophy"
                      size={22}
                      color={color.color}
                      isSolid
                    />
                  ),
                }}
              />
              <Tabs.Screen
                name="historia"
                options={{
                  tabBarLabel: ({ focused }) => (
                    <Text
                      className={cn(
                        focused ? "text-[#8cd0f7] " : "text-[#3aa2df]",
                        "mb-2"
                      )}
                    >
                      History
                    </Text>
                  ),
                  title: "Historia",
                  tabBarIcon: (color) => (
                    <IconComponent
                      name="faDatabase"
                      size={22}
                      color={color.color}
                      isSolid
                    />
                  ),
                }}
              />
              <Tabs.Screen
                name="dev"
                options={{
                  tabBarLabel: ({ focused }) => (
                    <Text
                      className={cn(
                        focused ? "text-[#8cd0f7] " : "text-[#3aa2df]",
                        "mb-2"
                      )}
                    >
                      Dx Tips
                    </Text>
                  ),
                  title: "Develop by",
                  tabBarIcon: (color) => (
                    <IconComponent
                      name="faCircleDollarToSlot"
                      size={22}
                      color={color.color}
                      isSolid
                    />
                  ),
                }}
              />
            </Tabs>
            <StatusBar className="bg-basic-base" />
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
