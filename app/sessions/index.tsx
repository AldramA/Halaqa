import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import React from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Colors } from "../../constants/Colors";
import { useHalaqa } from "../../context/HalaqaContext";

export default function SessionListScreen() {
  const { sessions } = useHalaqa();

  return (
    <View style={styles.container}>
      <FlatList
        data={sessions}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>لا توجد جلسات لهذه الحلقة</Text>
          </View>
        }
        renderItem={({ item }) => (
          <Link
            href={{
              pathname: "/sessions/active",
              params: { sessionId: item.id },
            }}
            asChild
          >
            <TouchableOpacity style={styles.card}>
              <View style={styles.iconContainer}>
                <Ionicons name="calendar" size={24} color={Colors.primary} />
              </View>
              <View style={styles.info}>
                <Text style={styles.date}>
                  {new Date(item.date).toLocaleDateString("ar-EG", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </Text>
                <Text style={styles.time}>
                  {new Date(item.date).toLocaleTimeString("ar-EG", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </Text>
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  listContent: {
    padding: 15,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f1f2f6",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 15,
  },
  info: {
    flex: 1,
  },
  date: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.text,
  },
  time: {
    fontSize: 14,
    color: Colors.textLight,
  },
  emptyState: {
    alignItems: "center",
    marginTop: 50,
  },
  emptyText: {
    fontSize: 18,
    color: Colors.textLight,
  },
});
