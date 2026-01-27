import { Stack } from "expo-router";
import { I18nManager } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Colors } from "../constants/Colors";
import { HalaqaProvider } from "../context/HalaqaContext";

I18nManager.allowRTL(true);
I18nManager.forceRTL(true);

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <HalaqaProvider>
        <Stack
          screenOptions={{
            headerStyle: {
              backgroundColor: Colors.primary,
            },
            headerTintColor: "#fff",
            headerTitleStyle: {
              fontWeight: "bold",
            },
            contentStyle: {
              backgroundColor: Colors.background,
            },
            headerTitleAlign: "center",
          }}
        >
          <Stack.Screen name="index" options={{ title: "الرئيسية" }} />
          <Stack.Screen name="halaqas/add" options={{ title: "إضافة حلقة" }} />
          <Stack.Screen
            name="halaqas/[id]"
            options={{ title: "تفاصيل الحلقة" }}
          />

          <Stack.Screen
            name="students/index"
            options={{ title: "قائمة الطلاب" }}
          />
          <Stack.Screen
            name="students/pick"
            options={{ title: "إضافة طالب موجود" }}
          />
          <Stack.Screen name="students/add" options={{ title: "إضافة طالب" }} />
          <Stack.Screen
            name="students/[id]"
            options={{ title: "ملف الطالب" }}
          />

          <Stack.Screen
            name="sessions/index"
            options={{ title: "سجل الجلسات" }}
          />
          <Stack.Screen
            name="sessions/active"
            options={{ title: "تسجيل الحضور" }}
          />
        </Stack>
      </HalaqaProvider>
    </SafeAreaProvider>
  );
}
