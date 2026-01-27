import { Ionicons } from "@expo/vector-icons";
import { Link, useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Colors } from "../../constants/Colors";
import { useHalaqa } from "../../context/HalaqaContext";
import { getSessionAttendance, markAttendance } from "../../database/sessions";

export default function ActiveSessionScreen() {
  const { sessionId } = useLocalSearchParams();
  const { students, refreshSessions, startNewSession } = useHalaqa();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [attendanceMap, setAttendanceMap] = useState<Record<number, boolean>>(
    {},
  );

  useEffect(() => {
    if (sessionId) {
      // Load existing session
      const existing = getSessionAttendance(Number(sessionId));
      const initialMap: Record<number, boolean> = {};

      students.forEach((s) => {
        const record = existing.find((r) => r.student_id === s.id);
        initialMap[s.id] = record ? record.status === "PRESENT" : true;
      });
      setAttendanceMap(initialMap);
    } else {
      // New session: Default all to PRESENT
      const initialMap: Record<number, boolean> = {};
      students.forEach((s) => {
        initialMap[s.id] = true;
      });
      setAttendanceMap(initialMap);
    }
  }, [sessionId, students]);

  const toggleAttendance = (studentId: number) => {
    setAttendanceMap((prev) => ({
      ...prev,
      [studentId]: !prev[studentId],
    }));
  };

  const handleSave = () => {
    let targetSessionId = sessionId ? Number(sessionId) : null;

    if (!targetSessionId) {
      try {
        targetSessionId = startNewSession();
      } catch (e) {
        Alert.alert("خطأ", "فشل إنشاء الجلسة");
        return;
      }
    }

    Object.entries(attendanceMap).forEach(([studentId, isPresent]) => {
      markAttendance(
        targetSessionId!,
        Number(studentId),
        isPresent ? "PRESENT" : "ABSENT",
      );
    });

    refreshSessions();
    Alert.alert("تم الحفظ", "تم تسجيل الحضور بنجاح", [
      { text: "حسناً", onPress: () => router.back() },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.dateText}>
          {new Date().toLocaleDateString("ar-EG", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </Text>
      </View>

      <FlatList
        data={students}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.card,
              attendanceMap[item.id] ? styles.presentCard : styles.absentCard,
            ]}
            onPress={() => toggleAttendance(item.id)}
          >
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.level}>{item.level}</Text>
            </View>

            <View style={styles.status}>
              <Text
                style={[
                  styles.statusText,
                  attendanceMap[item.id]
                    ? styles.presentText
                    : styles.absentText,
                ]}
              >
                {attendanceMap[item.id] ? "حاضر" : "غائب"}
              </Text>
              <Ionicons
                name={
                  attendanceMap[item.id] ? "checkmark-circle" : "close-circle"
                }
                size={28}
                color={attendanceMap[item.id] ? Colors.success : Colors.danger}
              />
            </View>
          </TouchableOpacity>
        )}
      />

      <View style={[styles.footer, { paddingBottom: 15 + insets.bottom }]}>
        <Link href="/students/add" asChild>
          <TouchableOpacity style={styles.addButton}>
            <Ionicons name="person-add" size={24} color={Colors.primary} />
            <Text style={styles.addButtonText}>طالب جديد</Text>
          </TouchableOpacity>
        </Link>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>إنهاء وحفظ</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    padding: 15,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    alignItems: "center",
  },
  dateText: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.primary,
  },
  listContent: {
    padding: 15,
    paddingBottom: 100,
  },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "transparent",
  },
  presentCard: {
    borderColor: Colors.success,
    backgroundColor: "#f0fdf4",
  },
  absentCard: {
    borderColor: Colors.danger,
    backgroundColor: "#fef2f2",
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.text,
  },
  level: {
    fontSize: 14,
    color: Colors.textLight,
  },
  status: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  statusText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  presentText: {
    color: Colors.success,
  },
  absentText: {
    color: Colors.danger,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    flexDirection: "row",
    gap: 10,
  },
  addButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.primary,
    gap: 8,
  },
  addButtonText: {
    color: Colors.primary,
    fontWeight: "bold",
    fontSize: 16,
  },
  saveButton: {
    flex: 2,
    backgroundColor: Colors.secondary,
    alignItems: "center",
    justifyContent: "center",
    padding: 15,
    borderRadius: 10,
  },
  saveButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
});
