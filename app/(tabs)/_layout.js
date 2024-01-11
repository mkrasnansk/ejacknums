import { Tabs } from "expo-router";
import { ImageBackground, StatusBar, StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import IconComponent from "../../src/components/IconComponent";
import { useAssets } from "expo-asset";
import { useEffect, useState } from "react";

const image = { uri: "/assets/bg1.svg" };
const TabsLayout = () => {
  const [assets] = useAssets([require("assets/bg1.svg")]);
  const [imgSrc, setImgSrc] = useState(null);
  useEffect(() => {
    assets && setImgSrc(assets[0]);
  }, [assets]);

  return (
    <SafeAreaProvider>
      <View className="flex-1">
        <ImageBackground style={styles.image} source={image} resizeMode="cover">
          <Tabs
            screenOptions={{
              tabBarActiveTintColor: "#8cd0f7",
              tabBarInactiveTintColor: "#3aa2df",
              headerShown: false,
              tabBarStyle: {
                height: 75,
                backgroundColor: "#265b97",
              },
              tabBarLabelStyle: {
                fontSize: 15,
                fontWeight: "bold",
                marginBottom: 10,
              },
            }}
          >
            <Tabs.Screen
              name="nums"
              options={{
                tabBarLabel: "EuroJackpot",
                title: "EuroJackpot",
                tabBarIcon: (color) => (
                  <IconComponent name="faHeart" size={24} color={color.color} />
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
                    name="faRectangleList"
                    size={24}
                    color={color.color}
                  />
                ),
              }}
            />
          </Tabs>
          <StatusBar backgroundColor="#265b97" />
        </ImageBackground>
      </View>
    </SafeAreaProvider>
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
  text: {
    color: "white",
    fontSize: 42,
    lineHeight: 84,
    fontWeight: "bold",
    textAlign: "center",
    backgroundColor: "#000000c0",
  },
});
