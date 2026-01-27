import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Colors } from "../../constants/Colors";
import { useHalaqa } from "../../context/HalaqaContext";
import { getStudent, getStudentStats } from "../../database/students";
import { Student, StudentStats } from "../../types";

export default function StudentDetailsScreen() {
  const { id } = useLocalSearchParams();
  const { removeStudentFromCurrentHalaqa, currentHalaqa } = useHalaqa();
  const router = useRouter();

  const [student, setStudent] = useState<Student | null>(null);
  const [stats, setStats] = useState<StudentStats | null>(null);

  useEffect(() => {
    if (id && currentHalaqa) {
      const data = getStudent(Number(id));
      setStudent(data);
      const s = getStudentStats(Number(id), currentHalaqa.id);
      setStats(s);
    }
  }, [id, currentHalaqa]);

  const handleDelete = () => {
    Alert.alert("إزالة الطالب", "هل أنت متأكد من إزالة هذا الطالب من الحلقة؟", [
      { text: "إلغاء", style: "cancel" },
      {
        text: "إزالة",
        style: "destructive",
        onPress: () => {
          removeStudentFromCurrentHalaqa(Number(id));
          router.back();
        },
      },
    ]);
  };

  const handleCall = () => {
    if (student?.phone) {
      Linking.openURL(`tel:${student.phone}`);
    }
  };

  if (!student || !stats) return null;

  const attendanceRate =
    stats.totalPresent + stats.totalAbsent > 0
      ? Math.round(
          (stats.totalPresent / (stats.totalPresent + stats.totalAbsent)) * 100,
        )
      : 0;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{student.name[0]}</Text>
        </View>
        <Text style={styles.name}>{student.name}</Text>
        <View style={styles.row}>
          <Text style={styles.label}>المستوى / المنهج:</Text>
          <Text style={styles.value}>{student.level}</Text>
        </View>

        {student.phone && (
          <TouchableOpacity style={styles.phoneButton} onPress={handleCall}>
            <Ionicons name="call" size={20} color="#fff" />
            <Text style={styles.phoneText}>{student.phone}</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{stats.totalPresent}</Text>
          <Text style={styles.statLabel}>حضور</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{stats.totalAbsent}</Text>
          <Text style={styles.statLabel}>غياب</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{attendanceRate}%</Text>
          <Text style={styles.statLabel}>نسبة الالتزام</Text>
        </View>
      </View>

      <View style={styles.infoCard}>
        <View style={styles.row}>
          <Text style={styles.label}>السن:</Text>
          <Text style={styles.value}>{student.age} سنة</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>تاريخ الانضمام:</Text>
          <Text style={styles.value}>
            {new Date(student.created_at).toLocaleDateString("ar-EG")}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>آخر حضور:</Text>
          <Text style={styles.value}>
            {stats.lastAttended
              ? new Date(stats.lastAttended).toLocaleDateString("ar-EG")
              : "لم يحضر بعد"}
          </Text>
        </View>
      </View>

      <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
        <Ionicons
          name="remove-circle-outline"
          size={24}
          color={Colors.danger}
        />
        <Text style={styles.deleteText}>إزالة من الحلقة</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 20,
  },
  headerCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    marginBottom: 20,
    elevation: 2,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },
  avatarText: {
    fontSize: 32,
    color: "#fff",
    fontWeight: "bold",
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.text,
    marginBottom: 5,
    textAlign: "center",
  },
  level: {
    fontSize: 18,
    color: Colors.textLight,
    marginBottom: 15,
  },
  phoneButton: {
    flexDirection: "row",
    backgroundColor: Colors.success,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    alignItems: "center",
    gap: 8,
  },
  phoneText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  statBox: {
    backgroundColor: "#fff",
    flex: 1,
    marginHorizontal: 5,
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
    elevation: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.secondary,
  },
  statLabel: {
    fontSize: 14,
    color: Colors.textLight,
    marginTop: 5,
  },
  infoCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
    paddingBottom: 10,
  },
  label: {
    fontSize: 16,
    color: Colors.textLight,
  },
  value: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.text,
  },
  deleteButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: Colors.danger,
    gap: 10,
    marginBottom: 50,
  },
  deleteText: {
    color: Colors.danger,
    fontSize: 18,
    fontWeight: "bold",
  },
});
