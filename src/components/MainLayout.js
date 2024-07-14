import { Tabs } from "expo-router";
import React, { useEffect, useRef } from "react";
import { Animated, StatusBar, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import IconComponent from "../../src/components/IconComponent";
import { cn } from "../../src/helpers/utils";
import { initTipsDb } from "../store/features/tips/tipsSlice";
import { supabase } from "../utils/supabase";
import * as Application from "expo-application";
import { initUserDb } from "../store/features/user/userSlice";

const fetchData = async () => {
  const { data, error } = await supabase.from("dxtips").select("*");
  if (error) {
    console.error("Error fetching dxtips:", error.message);
    return;
  } else {
    return data;
  }
};

const fetchUser = async () => {
  const { data, error } = await supabase.from("users").select("*");
  if (error) {
    console.error("Error fetching users:", error.message);
    return;
  } else {
    const actualDid = Application.getAndroidId();

    console.log(actualDid, " | ", data);
    return data;
  }
};

const MainLayout = () => {
  const dispatch = useDispatch();
  const translateXAnimation = useRef(new Animated.Value(0)).current;
  const user = useSelector((state) => state.user.data);
  useEffect(() => {
    try {
      fetchData()
        .then((e) => {
          if (!e.length) {
            return;
          }
          dispatch(initTipsDb(e));
        })
        .catch((e) => console.log(e, "errr then catch init supa"));
    } catch (error) {
      console.log(error, "catch TRY init supa");
    }
    try {
      fetchUser()
        .then((e) => {
          if (!e) {
            return;
          } else {
            const userFromDb = e.find((u) => u.deviceid === Application.getAndroidId());
            if (!userFromDb) {
              dispatch(initUserDb(null));
            } else {
              dispatch(initUserDb(userFromDb));
            }
          }
        })
        .catch((e) => console.log(e, "errr then catch init user"));
    } catch (error) {
      console.log(error, "catch TRY init user");
    }
  }, []);

  useEffect(() => {
    const loopAnimation = () => {
      Animated.timing(translateXAnimation, {
        toValue: -100,
        duration: 8000,
        useNativeDriver: true,
      }).start(() => {
        Animated.timing(translateXAnimation, {
          toValue: 0,
          duration: 8000,
          useNativeDriver: true,
        }).start(loopAnimation);
      });
    };

    loopAnimation();

    return () => {
      translateXAnimation.stopAnimation();
    };
  }, []);
  return (
    <View className="flex flex-col h-full relative">
      <Animated.View
        style={{
          transform: [{ translateX: translateXAnimation }],
        }}
        className="bg-basic-base  w-[1700] rounded-full h-[1490] absolute -left-[600] -bottom-[1425] z-20"
      ></Animated.View>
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
      <StatusBar backgroundColor="#5a6472" />
    </View>
  );
};

export default MainLayout;
