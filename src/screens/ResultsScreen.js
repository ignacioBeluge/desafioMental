import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { useGame } from "../context/GameContext";
import { saveSession, updateHighScore } from "../storage/storage";

export default function ResultsScreen({ navigation }) {
  const { session, resetSession } = useGame();
  const [isNewRecord, setIsNewRecord] = useState(false);

  useEffect(() => {
    if (!session) return;

    // Guarda la sesión y verifica si es nuevo récord
    saveSession(session);
    updateHighScore(session.totalScore).then(setIsNewRecord);
  }, []);

  if (!session) return null;

  const total     = session.results.length;
  const correct   = session.results.filter((r) => r.correct).length;
  const incorrect = session.results.filter((r) => !r.correct && !r.timeout).length;
  const timeouts  = session.results.filter((r) => r.timeout).length;
  const precision = total > 0 ? Math.round((correct / total) * 100) : 0;
  const avgTime   = total > 0
    ? Math.round(session.results.reduce((acc, r) => acc + r.timeMs, 0) / total / 1000)
    : 0;

  const handlePlayAgain = () => {
    resetSession();
    navigation.navigate("Config");
  };

  const handleHome = () => {
    resetSession();
    navigation.navigate("Home");
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>Resultado</Text>

      {isNewRecord && (
        <Text style={styles.record}>🏆 ¡Nuevo Récord!</Text>
      )}

      {/* PUNTAJE TOTAL */}
      <View style={styles.scoreCard}>
        <Text style={styles.scoreLabel}>Puntaje total</Text>
        <Text style={styles.scoreValue}>{session.totalScore} pts</Text>
      </View>

      {/* ESTADÍSTICAS */}
      <View style={styles.statsGrid}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{correct}</Text>
          <Text style={styles.statLabel}>✅ Correctas</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{incorrect}</Text>
          <Text style={styles.statLabel}>❌ Incorrectas</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{timeouts}</Text>
          <Text style={styles.statLabel}>⏱️ Sin respuesta</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{precision}%</Text>
          <Text style={styles.statLabel}>🎯 Precisión</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{avgTime}s</Text>
          <Text style={styles.statLabel}>⚡ Tiempo promedio</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{total}</Text>
          <Text style={styles.statLabel}>🔢 Total rondas</Text>
        </View>
      </View>

      {/* DETALLE POR RONDA */}
      <Text style={styles.detailTitle}>Detalle por ronda</Text>
      {session.results.map((r, i) => (
        <View key={i} style={[styles.roundRow, r.correct ? styles.roundCorrect : styles.roundWrong]}>
          <Text style={styles.roundNum}>#{i + 1}</Text>
          <Text style={styles.roundStatus}>
            {r.timeout ? "⏱️ Tiempo" : r.correct ? "✅ Correcta" : "❌ Incorrecta"}
          </Text>
          <Text style={styles.roundPoints}>
            {r.pointsEarned > 0 ? "+" : ""}{r.pointsEarned} pts
          </Text>
        </View>
      ))}

      <TouchableOpacity style={styles.btnPrimary} onPress={handlePlayAgain}>
        <Text style={styles.btnText}>Jugar de nuevo</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btnSecondary} onPress={handleHome}>
        <Text style={styles.btnTextSecondary}>Ir al inicio</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:        { padding: 24, backgroundColor: "#f5f5f5", flexGrow: 1 },
  title:            { fontSize: 32, fontWeight: "bold", color: "#07acf8", textAlign: "center", marginBottom: 8 },
  record:           { fontSize: 22, color: "#ff6f00", textAlign: "center", fontWeight: "bold", marginBottom: 16 },
  scoreCard:        { backgroundColor: "#07acf8", borderRadius: 16, padding: 24, alignItems: "center", marginBottom: 24 },
  scoreLabel:       { color: "#fff", fontSize: 16, marginBottom: 4 },
  scoreValue:       { color: "#fff", fontSize: 48, fontWeight: "bold" },
  statsGrid:        { flexDirection: "row", flexWrap: "wrap", gap: 12, marginBottom: 24 },
  statBox:          { backgroundColor: "#fff", borderRadius: 12, padding: 16, alignItems: "center", width: "30%", flexGrow: 1 },
  statValue:        { fontSize: 24, fontWeight: "bold", color: "#07acf8" },
  statLabel:        { fontSize: 12, color: "#666", textAlign: "center", marginTop: 4 },
  detailTitle:      { fontSize: 18, fontWeight: "bold", color: "#333", marginBottom: 12 },
  roundRow:         { flexDirection: "row", justifyContent: "space-between", padding: 12, borderRadius: 10, marginBottom: 8 },
  roundCorrect:     { backgroundColor: "#e8f5e9" },
  roundWrong:       { backgroundColor: "#ffebee" },
  roundNum:         { fontWeight: "bold", color: "#333" },
  roundStatus:      { color: "#333" },
  roundPoints:      { fontWeight: "bold", color: "#07acf8" },
  btnPrimary:       { backgroundColor: "#07acf8", padding: 16, borderRadius: 12, alignItems: "center", marginTop: 24 },
  btnSecondary:     { borderColor: "#07acf8", borderWidth: 2, padding: 16, borderRadius: 12, alignItems: "center", marginTop: 12 },
  btnText:          { color: "#fff", fontSize: 18, fontWeight: "bold" },
  btnTextSecondary: { color: "#07acf8", fontSize: 18, fontWeight: "bold" },
});