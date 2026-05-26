import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from "react-native";
import { getHistory, clearAll } from "../storage/storage";

const MODE_LABELS = {
  classic:     "✏️ Clásico",
  truefalse:   "✅ V/F",
  multichoice: "🔢 Multiple",
  endless:     "⏱️ Endless",
};

const DIFFICULTY_LABELS = {
  easy:   "🟢 Fácil",
  medium: "🟡 Medio",
  hard:   "🔴 Difícil",
};

export default function HistoryScreen({ navigation }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    getHistory().then(setHistory);
  }, []);

  const handleClear = () => {
    Alert.alert(
      "Borrar historial",
      "¿Estás seguro? Se borrarán todas las partidas y el récord.",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Borrar",
          style: "destructive",
          onPress: async () => {
            await clearAll();
            setHistory([]);
          },
        },
      ]
    );
  };

  const formatDate = (iso) => {
    const d = new Date(iso);
    return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()} ${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`;
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>📋 Historial</Text>

      {history.length === 0 ? (
        <Text style={styles.empty}>No hay partidas jugadas todavía.</Text>
      ) : (
        history.map((session, i) => {
          const total     = session.results.length;
          const correct   = session.results.filter((r) => r.correct).length;
          const precision = total > 0 ? Math.round((correct / total) * 100) : 0;

          return (
            <View key={i} style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardDate}>{formatDate(session.date)}</Text>
                <Text style={styles.cardScore}>{session.totalScore} pts</Text>
              </View>
              <View style={styles.cardRow}>
                <Text style={styles.cardTag}>{MODE_LABELS[session.mode]}</Text>
                <Text style={styles.cardTag}>{DIFFICULTY_LABELS[session.difficulty]}</Text>
                <Text style={styles.cardTag}>🎯 {precision}%</Text>
                <Text style={styles.cardTag}>✅ {correct}/{total}</Text>
              </View>
            </View>
          );
        })
      )}

      {history.length > 0 && (
        <TouchableOpacity style={styles.btnClear} onPress={handleClear}>
          <Text style={styles.btnClearText}>Borrar historial</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity style={styles.btnBack} onPress={() => navigation.goBack()}>
        <Text style={styles.btnBackText}>← Volver</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:    { padding: 24, backgroundColor: "#f5f5f5", flexGrow: 1 },
  title:        { fontSize: 28, fontWeight: "bold", color: "#07acf8", marginBottom: 24, textAlign: "center" },
  empty:        { textAlign: "center", color: "#999", fontSize: 16, marginTop: 40 },
  card:         { backgroundColor: "#fff", borderRadius: 12, padding: 16, marginBottom: 12, elevation: 2 },
  cardHeader:   { flexDirection: "row", justifyContent: "space-between", marginBottom: 10 },
  cardDate:     { color: "#666", fontSize: 13 },
  cardScore:    { color: "#07acf8", fontWeight: "bold", fontSize: 18 },
  cardRow:      { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  cardTag:      { backgroundColor: "#f0e6ff", color: "#07acf8", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, fontSize: 13, fontWeight: "bold" },
  btnClear:     { borderColor: "#f44336", borderWidth: 2, padding: 14, borderRadius: 12, alignItems: "center", marginTop: 24 },
  btnClearText: { color: "#f44336", fontWeight: "bold", fontSize: 16 },
  btnBack:      { padding: 14, alignItems: "center", marginTop: 12 },
  btnBackText:  { color: "#07acf8", fontSize: 16 },
});