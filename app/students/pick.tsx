import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { Colors } from "../../constants/Colors";
import { useHalaqa } from "../../context/HalaqaContext";

export default function PickStudentScreen() {
  const { allStudents, students, addExistingStudentToHalaqa } = useHalaqa();
  const router = useRouter();
  const [search, setSearch] = useState("");

  // Filter out students already in the current halaqa
  const availableStudents = allStudents.filter(
    (as) => !students.some((s) => s.id === as.id),
  );

  const filteredStudents = availableStudents.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handleAdd = (studentId: number) => {
    addExistingStudentToHalaqa(studentId);
    Alert.alert("تم الإضافة", "تم إضافة الطالب للحلقة بنجاح");
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={Colors.textLight} />
        <TextInput
          style={styles.searchInput}
          placeholder="بحث عن طالب..."
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <FlatList
        data={filteredStudents}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>لا يوجد طلاب متاحين</Text>
            <Text style={styles.emptySubText}>
              كل الطلاب مضافين بالفعل أو القائمة فارغة
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.studentCard}>
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.level}>{item.level}</Text>
            </View>
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => handleAdd(item.id)}
            >
              <Ionicons name="add-circle" size={32} color={Colors.secondary} />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    margin: 15,
    paddingHorizontal: 15,
    borderRadius: 10,
    height: 50,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    textAlign: "right",
  },
  listContent: {
    padding: 15,
    paddingTop: 0,
  },
  studentCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 1,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.text,
    marginBottom: 4,
  },
  level: {
    fontSize: 14,
    color: Colors.textLight,
  },
  addButton: {
    padding: 5,
  },
  emptyState: {
    alignItems: "center",
    marginTop: 50,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.textLight,
  },
  emptySubText: {
    fontSize: 14,
    color: Colors.textLight,
    marginTop: 5,
  },
});
