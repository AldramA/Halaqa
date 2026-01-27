import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Colors } from "../constants/Colors";
import { useHalaqa } from "../context/HalaqaContext";
import { getHalaqaStats } from "../database/halaqas";

export default function HalaqaListScreen() {
  const { halaqas, refreshHalaqas, setCurrentHalaqaId } = useHalaqa();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    refreshHalaqas();
    setCurrentHalaqaId(null); // Reset selection when on main list
  }, []);

  const handleHalaqaPress = (id: number) => {
    setCurrentHalaqaId(id);
    router.push(`/halaqas/${id}`);
  };

  const renderHalaqaItem = ({ item }: { item: any }) => {
    const stats = getHalaqaStats(item.id);

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => handleHalaqaPress(item.id)}
      >
        <View style={styles.cardHeader}>
          <View style={styles.iconBg}>
            <Ionicons name="book" size={24} color={Colors.primary} />
          </View>
          <View style={styles.cardInfo}>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardSubtitle}>{item.level}</Text>
          </View>
          <Ionicons name="chevron-back" size={24} color={Colors.textLight} />
        </View>

        <View style={styles.cardStats}>
          <View style={styles.statItem}>
            <Ionicons
              name="people-outline"
              size={16}
              color={Colors.textLight}
            />
            <Text style={styles.statText}>{stats.studentCount} طالب</Text>
          </View>
          <View style={styles.statItem}>
            <Ionicons
              name="calendar-outline"
              size={16}
              color={Colors.textLight}
            />
            <Text style={styles.statText}>{stats.sessionCount} جلسة</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>حلقات العلوم الشرعية 🕌</Text>
        <Text style={styles.subText}>اختر الحلقة للمتابعة</Text>
      </View>

      <FlatList
        data={halaqas}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderHalaqaItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="library-outline" size={64} color={Colors.border} />
            <Text style={styles.emptyText}>لا توجد حلقات مضافة</Text>
            <Text style={styles.emptySubText}>ابدأ بإضافة حلقتك الأولى</Text>
          </View>
        }
      />

      <TouchableOpacity
        style={[styles.fab, { bottom: 30 + insets.bottom }]}
        onPress={() => router.push("/halaqas/add")}
      >
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    padding: 24,
    paddingBottom: 16,
  },
  welcomeText: {
    fontSize: 26,
    fontWeight: "bold",
    color: Colors.primary,
    marginBottom: 8,
    lineHeight: 32,
  },
  subText: {
    fontSize: 15,
    color: Colors.textLight,
    lineHeight: 22,
  },
  listContent: {
    padding: 20,
    paddingBottom: 100,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  iconBg: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#f1f5f9",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 14,
  },
  cardInfo: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: Colors.text,
    marginBottom: 6,
    lineHeight: 24,
  },
  cardSubtitle: {
    fontSize: 15,
    color: Colors.textLight,
    lineHeight: 20,
  },
  cardStats: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
    paddingTop: 14,
    gap: 24,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  statText: {
    fontSize: 14,
    color: Colors.textLight,
    lineHeight: 20,
  },
  emptyState: {
    alignItems: "center",
    marginTop: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.textLight,
    marginTop: 16,
  },
  emptySubText: {
    fontSize: 14,
    color: Colors.textLight,
    marginTop: 8,
  },
  fab: {
    position: "absolute",
    left: 30,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.secondary,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
    zIndex: 999,
    shadowColor: Colors.secondary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
});
