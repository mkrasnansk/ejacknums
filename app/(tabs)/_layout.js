import { Tabs } from "expo-router";
import {
  ImageBackground,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Animated,
} from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import IconComponent from "../../src/components/IconComponent";
import { useAssets } from "expo-asset";
import { useEffect, useRef, useState } from "react";
import { PersistGate } from "redux-persist/integration/react";
import { Provider } from "react-redux";
import { persistor, store } from "../../src/store/store";
import "../../src/global.css";
import { cn } from "../../src/helpers/utils";

const image = { uri: "../../assets/bg1.svg" };
const TabsLayout = () => {
  const translateXAnimation = useRef(new Animated.Value(0)).current;
  const [assets] = useAssets([require("../../assets/bg1.svg")]);
  const [imgSrc, setImgSrc] = useState(null);
  useEffect(() => {
    assets && setImgSrc(assets[0]);
  }, [assets]);

  useEffect(() => {
    const loopAnimation = () => {
      Animated.timing(translateXAnimation, {
        toValue: -100, // Move 100px to the right
        duration: 8000,
        useNativeDriver: true,
      }).start(() => {
        Animated.timing(translateXAnimation, {
          toValue: 0, // Move back to the original position
          duration: 8000,
          useNativeDriver: true,
        }).start(loopAnimation); // Call itself to loop
      });
    };

    loopAnimation(); // Start the loop

    return () => {
      // Cleanup function to stop the animation when the component unmounts
      translateXAnimation.stopAnimation();
    };
  }, []);

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <SafeAreaProvider>
          <View className="flex flex-col h-full relative">
            <Animated.View
              style={{
                transform: [{ translateX: translateXAnimation }], // Use translateX for horizontal movement
              }}
              className="bg-basic-base  w-[1700] rounded-full h-[1490] absolute -left-[600] -bottom-[1425] z-20"
            ></Animated.View>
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
                  backgroundColor: "transparent",
                  padding: 10,
                  zIndex: 3000,
                  borderTopColor: "transparent",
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
