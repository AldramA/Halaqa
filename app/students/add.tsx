import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { Colors } from "../../constants/Colors";
import { useHalaqa } from "../../context/HalaqaContext";

export default function AddStudentScreen() {
  const { addNewStudent } = useHalaqa();
  const router = useRouter();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");
  const [level, setLevel] = useState("");

  const handleSave = () => {
    if (!name || !age || !level) {
      Alert.alert("تنبيه", "يرجى ملء جميع الحقول المطلوبة");
      return;
    }

    addNewStudent(name, parseInt(age), level, phone);
    router.back();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>اسم الطالب (رباعي) *</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="مثال: أحمد محمد علي"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>السن *</Text>
          <TextInput
            style={styles.input}
            value={age}
            onChangeText={setAge}
            placeholder="مثال: 10"
            keyboardType="numeric"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>المستوى / المنهج الحالي *</Text>
          <TextInput
            style={styles.input}
            value={level}
            onChangeText={setLevel}
            placeholder="مثال: عمدة الأحكام، الآجرومية، جزء عم"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>رقم ولي الأمر (اختياري)</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            placeholder="01xxxxxxxxx"
            keyboardType="phone-pad"
          />
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>حفظ الطالب</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  form: {
    padding: 24,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.text,
    marginBottom: 10,
    textAlign: "right",
    lineHeight: 22,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    textAlign: "right",
    lineHeight: 22,
  },
  saveButton: {
    backgroundColor: Colors.secondary,
    borderRadius: 14,
    padding: 20,
    alignItems: "center",
    marginTop: 32,
    elevation: 3,
    shadowColor: Colors.secondary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  saveButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    lineHeight: 24,
  },
});
