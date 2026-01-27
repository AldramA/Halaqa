import { Ionicons } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
import React, { useState } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Colors } from "../../constants/Colors";
import { useHalaqa } from "../../context/HalaqaContext";

export default function StudentListScreen() {
  const { students } = useHalaqa();
  const [search, setSearch] = useState("");
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()),
  );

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
            <Text style={styles.emptyText}>لا يوجد طلاب حالياً</Text>
            <Text style={styles.emptySubText}>أضف طلابك لتبدأ</Text>
          </View>
        }
        renderItem={({ item }) => (
          <Link href={`/students/${item.id}`} asChild>
            <TouchableOpacity style={styles.studentCard}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{item.name[0]}</Text>
              </View>
              <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.level}>{item.level}</Text>
              </View>
              <Ionicons
                name="chevron-back"
                size={20}
                color={Colors.textLight}
              />
            </TouchableOpacity>
          </Link>
        )}
      />

      <View style={[styles.fabContainer, { bottom: 30 + insets.bottom }]}>
        <Link href="/students/pick" asChild>
          <TouchableOpacity
            style={[styles.fab, { backgroundColor: Colors.primary }]}
          >
            <Ionicons name="person-add" size={24} color="#fff" />
          </TouchableOpacity>
        </Link>

        <Link href="/students/add" asChild>
          <TouchableOpacity style={styles.fab}>
            <Ionicons name="add" size={30} color="#fff" />
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // ... existing styles ...
  fabContainer: {
    position: "absolute",
    bottom: 30,
    left: 30,
    gap: 15,
  },
  fab: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.secondary,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    margin: 16,
    marginBottom: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    height: 52,
    borderWidth: 1,
    borderColor: Colors.border,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    textAlign: "right",
    lineHeight: 22,
  },
  listContent: {
    padding: 16,
    paddingTop: 0,
    paddingBottom: 120,
  },
  studentCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 14,
  },
  avatarText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.text,
    marginBottom: 5,
    lineHeight: 24,
  },
  level: {
    fontSize: 14,
    color: Colors.textLight,
    lineHeight: 20,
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
