import { View } from "react-native";
import React from "react";
import { Tabs } from "expo-router";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { LinearGradient } from "expo-linear-gradient";
import { useThemeColors } from "@/hooks/useThemeColors";

function TabIcon({
  name,
  focused,
  colors,
}: {
  name: string;
  focused: boolean;
  colors: ReturnType<typeof useThemeColors>;
}) {
  const icon = (
    <FontAwesome6
      name={name}
      size={22}
      color={focused ? colors.primary : colors.outline}
    />
  );

  if (!focused) return icon;

  return (
    <LinearGradient
      colors={["#007291", "rgba(0,114,145,0.4)"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 8,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {icon}
    </LinearGradient>
  );
}

const TabsLayout = () => {
  const colors = useThemeColors();

  return (
    <View className="flex-1 bg-background">
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.outline,
          tabBarLabelStyle: {
            fontFamily: "SpaceGrotesk_700Bold",
            fontSize: 10,
            letterSpacing: 1.5,
            textTransform: "uppercase",
          },
          tabBarStyle: {
            backgroundColor: "rgba(10, 20, 28, 0.6)",
            borderTopWidth: 0,
            borderTopLeftRadius: 32,
            borderTopRightRadius: 32,
            position: "absolute",
            paddingTop: 8,
          },
          sceneStyle: { backgroundColor: "transparent" },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ focused }) => (
              <TabIcon name="house" focused={focused} colors={colors} />
            ),
          }}
        />
        <Tabs.Screen
          name="viewData"
          options={{
            title: "Metrics",
            tabBarIcon: ({ focused }) => (
              <TabIcon name="chart-line" focused={focused} colors={colors} />
            ),
          }}
        />
        <Tabs.Screen
          name="addTraining"
          options={{
            title: "Training",
            tabBarIcon: ({ focused }) => (
              <TabIcon name="scroll" focused={focused} colors={colors} />
            ),
          }}
        />
        <Tabs.Screen
          name="viewTraining"
          options={{
            title: "Start",
            tabBarIcon: ({ focused }) => (
              <TabIcon name="play" focused={focused} colors={colors} />
            ),
          }}
        />
      </Tabs>
    </View>
  );
};

export default TabsLayout;
