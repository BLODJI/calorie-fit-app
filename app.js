
import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
} from "react-native";

export default function App() {
  const [gender, setGender] = useState("male");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [activity, setActivity] = useState("1.2");
  const [goal, setGoal] = useState("maintain");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const calculateCalories = () => {
    const a = Number(age);
    const w = Number(weight);
    const h = Number(height);

    if (
      !age.trim() ||
      !weight.trim() ||
      !height.trim() ||
      !Number.isFinite(a) ||
      !Number.isFinite(w) ||
      !Number.isFinite(h) ||
      a < 15 || a > 100 ||
      w < 30 || w > 300 ||
      h < 100 || h > 250
    ) {
      setError("المرجو إدخال معلومات صحيحة");
      setResult(null);
      return;
    }

    // حساب معدل الحرق الأساسي
    let bmr;

    if (gender === "male") {
      bmr = 10 * w + 6.25 * h - 5 * a + 5;
    } else {
      bmr = 10 * w + 6.25 * h - 5 * a - 161;
    }

    // حساب السعرات حسب النشاط
    let calories = bmr * Number(activity);

    // حساب السعرات حسب الهدف
    if (goal === "lose") {
      calories -= 400;
    } else if (goal === "gain") {
      calories += 300;
    }

    calories = Math.round(calories);

    // توزيع المغذيات
    const protein = Math.round(calories * 0.25 / 4);
    const carbs = Math.round(calories * 0.50 / 4);
    const fats = Math.round(calories * 0.25 / 9);

    setError("");

    setResult({
      bmr: Math.round(bmr),
      calories,
      protein,
      carbs,
      fats,
    });
  };

  const resetForm = () => {
    setGender("male");
    setAge("");
    setWeight("");
    setHeight("");
    setActivity("1.2");
    setGoal("maintain");
    setResult(null);
    setError("");
  };

  const Option = ({ label, selected, onPress }) => (
    <TouchableOpacity
      style={[styles.option, selected && styles.selected]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.optionText,
          selected && styles.selectedText,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  const Field = ({ label, placeholder, value, onChange }) => (
    <View>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        keyboardType="numeric"
        value={value}
        onChangeText={onChange}
        placeholderTextColor="#999"
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F2F8F4" />

      <ScrollView contentContainerStyle={styles.content}>

        <Text style={styles.logo}>🔥 Calorie Fit</Text>
        <Text style={styles.subtitle}>
          احسب السعرات الحرارية ديالك بسهولة
        </Text>

        <View style={styles.card}>
          <Text style={styles.heading}>
            المعلومات الشخصية
          </Text>

          <Text style={styles.label}>الجنس</Text>
          <View style={styles.row}>
            <Option
              label="ذكر"
              selected={gender === "male"}
              onPress={() => setGender("male")}
            />
            <Option
              label="أنثى"
              selected={gender === "female"}
              onPress={() => setGender("female")}
            />
          </View>

          <Field
            label="العمر (سنة)"
            placeholder="مثال: 25"
            value={age}
            onChange={setAge}
          />

          <Field
            label="الوزن (kg)"
            placeholder="مثال: 70"
            value={weight}
            onChange={setWeight}
          />

          <Field
            label="الطول (cm)"
            placeholder="مثال: 175"
            value={height}
            onChange={setHeight}
          />

          <Text style={styles.label}>مستوى النشاط</Text>

          <View style={styles.column}>
            <Option
              label="قليل الحركة"
              selected={activity === "1.2"}
              onPress={() => setActivity("1.2")}
            />
            <Option
              label="نشاط خفيف (1-3 أيام)"
              selected={activity === "1.375"}
              onPress={() => setActivity("1.375")}
            />
            <Option
              label="نشاط متوسط (3-5 أيام)"
              selected={activity === "1.55"}
              onPress={() => setActivity("1.55")}
            />
            <Option
              label="نشاط مرتفع (6-7 أيام)"
              selected={activity === "1.725"}
              onPress={() => setActivity("1.725")}
            />
          </View>

          <Text style={styles.label}>الهدف ديالك</Text>

          <View style={styles.column}>
            <Option
              label="نقص الوزن"
              selected={goal === "lose"}
              onPress={() => setGoal("lose")}
            />
            <Option
              label="المحافظة على الوزن"
              selected={goal === "maintain"}
              onPress={() => setGoal("maintain")}
            />
            <Option
              label="زيادة الوزن"
              selected={goal === "gain"}
              onPress={() => setGoal("gain")}
            />
          </View>

          {error !== "" && (
            <Text style={styles.error}>{error}</Text>
          )}

          <TouchableOpacity
            style={styles.calculateButton}
            onPress={calculateCalories}
          >
            <Text style={styles.buttonText}>
              احسب السعرات الحرارية
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.resetButton}
            onPress={resetForm}
          >
            <Text style={styles.resetText}>
              إعادة تعيين
            </Text>
          </TouchableOpacity>
        </View>

        {result && (
          <View style={styles.resultCard}>
            <Text style={styles.resultTitle}>
              🎉 النتيجة ديالك
            </Text>

            <Text style={styles.smallText}>
              السعرات الحرارية اليومية
            </Text>

            <Text style={styles.calories}>
              {result.calories} kcal
            </Text>

            <Text style={styles.label}>
              معدل الحرق الأساسي: {result.bmr} kcal
            </Text>

            <View style={styles.divider} />

            <Text style={styles.heading}>
              المغذيات اليومية
            </Text>

            <Text style={styles.nutrient}>
              🥩 البروتين: {result.protein} g
            </Text>

            <Text style={styles.nutrient}>
              🍚 الكربوهيدرات: {result.carbs} g
            </Text>

            <Text style={styles.nutrient}>
              🥑 الدهون: {result.fats} g
            </Text>

            <Text style={styles.note}>
              النتائج تقديرية وليست تشخيصا طبيا.
            </Text>
          </View>
        )}

        <Text style={styles.footer}>
          Calorie Fit © 2026
        </Text>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F8F4",
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  logo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#16834A",
    textAlign: "center",
    marginTop: 20,
  },
  subtitle: {
    textAlign: "center",
    color: "#666",
    marginVertical: 12,
    fontSize: 15,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 18,
    marginTop: 15,
    elevation: 3,
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#16834A",
    marginBottom: 15,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
    marginTop: 15,
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#F5F7F5",
    borderWidth: 1,
    borderColor: "#DDE8DF",
    borderRadius: 10,
    padding: 13,
    fontSize: 16,
    textAlign: "right",
    color: "#222",
  },
  row: {
    flexDirection: "row",
    gap: 10,
  },
  column: {
    gap: 8,
  },
  option: {
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#F2F5F2",
    borderWidth: 1,
    borderColor: "#E2E9E3",
    alignItems: "center",
  },
  selected: {
    backgroundColor: "#16834A",
    borderColor: "#16834A",
  },
  optionText: {
    color: "#333",
    fontSize: 14,
  },
  selectedText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  calculateButton: {
    backgroundColor: "#16834A",
    padding: 16,
    borderRadius: 12,
    marginTop: 25,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },
  resetButton: {
    padding: 13,
    alignItems: "center",
    marginTop: 5,
  },
  resetText: {
    color: "#16834A",
    fontWeight: "bold",
  },
  error: {
    color: "red",
    marginTop: 12,
    textAlign: "center",
  },
  resultCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 18,
    marginTop: 20,
    elevation: 3,
  },
  resultTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#16834A",
    textAlign: "center",
  },
  smallText: {
    color: "#666",
    textAlign: "center",
    marginTop: 20,
  },
  calories: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#16834A",
    textAlign: "center",
    marginVertical: 10,
  },
  divider: {
    height: 1,
    backgroundColor: "#E0E0E0",
    marginVertical: 20,
  },
  nutrient: {
    fontSize: 17,
    marginVertical: 8,
    color: "#333",
  },
  note: {
    color: "#888",
    fontSize: 12,
    marginTop: 20,
    textAlign: "center",
  },
  footer: {
    textAlign: "center",
    color: "#888",
    marginTop: 25,
  },
});
