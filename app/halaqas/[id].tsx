import { Ionicons } from "@expo/vector-icons";
import { Link, useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { Colors } from "../../constants/Colors";
import { useHalaqa } from "../../context/HalaqaContext";
import { getHalaqaStats } from "../../database/halaqas";
import { HalaqaStats } from "../../types";

export default function HalaqaDetailsScreen() {
  const { id } = useLocalSearchParams();
  const {
    currentHalaqa,
    setCurrentHalaqaId,
    removeHalaqa,
    startNewSession,
    students,
    sessions,
  } = useHalaqa();
  const router = useRouter();
  const [stats, setStats] = useState<HalaqaStats>({
    studentCount: 0,
    sessionCount: 0,
  });

  useEffect(() => {
    if (id) {
      setCurrentHalaqaId(Number(id));
      setStats(getHalaqaStats(Number(id)));
    }
  }, [id, students, sessions]);

  const handleStartSession = () => {
    router.push("/sessions/active");
  };

  const handleDelete = () => {
    Alert.alert(
      "حذف الحلقة",
      "هل أنت متأكد من حذف هذه الحلقة؟ سيتم حذف جميع الجلسات وسجلات الحضور المرتبطة بها.",
      [
        { text: "إلغاء", style: "cancel" },
        {
          text: "حذف",
          style: "destructive",
          onPress: () => {
            removeHalaqa(Number(id));
            router.navigate("/");
          },
        },
      ],
    );
  };

  if (!currentHalaqa) return null;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>{currentHalaqa.name}</Text>
          <TouchableOpacity onPress={handleDelete}>
            <Ionicons name="trash-outline" size={24} color={Colors.danger} />
          </TouchableOpacity>
        </View>
        <Text style={styles.subtitle}>{currentHalaqa.level}</Text>
        {currentHalaqa.description && (
          <Text style={styles.description}>{currentHalaqa.description}</Text>
        )}
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.studentCount}</Text>
          <Text style={styles.statLabel}>الطلاب</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.sessionCount}</Text>
          <Text style={styles.statLabel}>الجلسات</Text>
        </View>
      </View>

      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={styles.mainButton}
          onPress={handleStartSession}
        >
          <Ionicons name="add-circle-outline" size={32} color="#fff" />
          <Text style={styles.mainButtonText}>بدء جلسة جديدة</Text>
        </TouchableOpacity>

        <View style={styles.grid}>
          <Link href="/students" asChild>
            <TouchableOpacity style={styles.gridButton}>
              <View style={[styles.iconBg, { backgroundColor: "#e0f2fe" }]}>
                <Ionicons name="people" size={24} color="#0284c7" />
              </View>
              <Text style={styles.gridButtonText}>الطلاب</Text>
              <Text style={styles.gridButtonSubText}>إدارة طلاب الحلقة</Text>
            </TouchableOpacity>
          </Link>

          <Link href="/sessions" asChild>
            <TouchableOpacity style={styles.gridButton}>
              <View style={[styles.iconBg, { backgroundColor: "#f0fdf4" }]}>
                <Ionicons name="calendar" size={24} color="#16a34a" />
              </View>
              <Text style={styles.gridButtonText}>السجل</Text>
              <Text style={styles.gridButtonSubText}>سجل الجلسات</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    padding: 24,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.text,
    lineHeight: 30,
    flex: 1,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.secondary,
    marginTop: 6,
    fontWeight: "600",
    lineHeight: 22,
  },
  description: {
    fontSize: 14,
    color: Colors.textLight,
    marginTop: 10,
    lineHeight: 22,
  },
  statsRow: {
    flexDirection: "row",
    padding: 20,
    gap: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 14,
    alignItems: "center",
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: "bold",
    color: Colors.primary,
    lineHeight: 38,
  },
  statLabel: {
    fontSize: 14,
    color: Colors.textLight,
    marginTop: 6,
    lineHeight: 18,
  },
  actionsContainer: {
    padding: 20,
    paddingTop: 0,
    gap: 16,
    paddingBottom: 40,
  },
  mainButton: {
    backgroundColor: Colors.secondary,
    borderRadius: 16,
    padding: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    elevation: 4,
    shadowColor: Colors.secondary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  mainButtonText: {
    color: "#fff",
    fontSize: 19,
    fontWeight: "bold",
    lineHeight: 24,
  },
  grid: {
    flexDirection: "row",
    gap: 14,
  },
  gridButton: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  iconBg: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  gridButtonText: {
    fontSize: 17,
    fontWeight: "bold",
    color: Colors.text,
    marginBottom: 6,
    lineHeight: 22,
  },
  gridButtonSubText: {
    fontSize: 13,
    color: Colors.textLight,
    textAlign: "center",
    lineHeight: 18,
  },
});
