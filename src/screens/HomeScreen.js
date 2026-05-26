import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { getHighScore } from "../storage/storage";

export default function HomeScreen({ navigation }) {
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    getHighScore().then(setHighScore);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Desafio mental</Text>
      <Text style={styles.subtitle}>¿Estas preparado para el desafío?</Text>

      <Text style={styles.highscore}>Puntuacion mas alta: {highScore} pts</Text>

      <TouchableOpacity style={styles.btnPrimary} onPress={() => navigation.navigate("Config")}>
        <Text style={styles.btnText}>Nueva Partida</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btnSecondary} onPress={() => navigation.navigate("History")}>
        <Text style={styles.btnTextSecondary}>Ver Historial</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:        { flex: 1, justifyContent: "center", alignItems: "center", padding: 24, backgroundColor: "#f5f5f5" },
  title:            { fontSize: 42, fontWeight: "bold", color: "#07acf8", marginBottom: 8 },
  subtitle:         { fontSize: 18, color: "#000000", marginBottom: 32 },
  highscore:        { fontSize: 20, fontWeight: "bold", color: "#ff7b00", marginBottom: 40 },
  btnPrimary:       { backgroundColor: "#07acf8", padding: 16, borderRadius: 12, width: "80%", alignItems: "center", marginBottom: 16 },
  btnSecondary:     { borderColor: "#07acf8", borderWidth: 2, padding: 16, borderRadius: 12, width: "80%", alignItems: "center" },
  btnText:          { color: "#fff", fontSize: 18, fontWeight: "bold" },
  btnTextSecondary: { color: "#07acf8", fontSize: 18, fontWeight: "bold" },
});