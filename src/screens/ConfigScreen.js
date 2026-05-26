import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { useGame } from "../context/GameContext";
import { DIFFICULTY, GAME_MODE, TIME_PER_OPERATION, DEFAULT_ROUNDS } from "../constants/game";

const DIFFICULTY_LABELS = {
  easy:   "Fácil",
  medium: "Medio",
  hard:   "Difícil",
};

const MODE_LABELS = {
  classic:     "Clásico",
  truefalse:   "Verdadero / Falso",
  multichoice: "Múltiple Choice",
  endless:     "Contra Reloj",
};

const ROUND_OPTIONS = [5, 10, 15, 20];

export default function ConfigScreen({ navigation }) {
  const { config, setConfig, startSession } = useGame();

  const update = (key, value) => setConfig((prev) => ({ ...prev, [key]: value }));

  const handleStart = () => {
    startSession();
    navigation.navigate("Game");
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Configurar Partida</Text>

      {/* DIFICULTAD */}
      <Text style={styles.label}>Dificultad</Text>
      <View style={styles.row}>
        {Object.values(DIFFICULTY).map((d) => (
          <TouchableOpacity
            key={d}
            style={[styles.option, config.difficulty === d && styles.optionSelected]}
            onPress={() => update("difficulty", d)}
          >
            <Text style={[styles.optionText, config.difficulty === d && styles.optionTextSelected]}>
              {DIFFICULTY_LABELS[d]}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* MODO DE JUEGO */}
      <Text style={styles.label}>Modo de juego</Text>
      <View style={styles.column}>
        {Object.values(GAME_MODE).map((m) => (
          <TouchableOpacity
            key={m}
            style={[styles.option, config.mode === m && styles.optionSelected]}
            onPress={() => update("mode", m)}
          >
            <Text style={[styles.optionText, config.mode === m && styles.optionTextSelected]}>
              {MODE_LABELS[m]}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* CANTIDAD DE RONDAS */}
      <Text style={styles.label}>Rondas</Text>
      <View style={styles.row}>
        {ROUND_OPTIONS.map((r) => (
          <TouchableOpacity
            key={r}
            style={[styles.option, config.totalRounds === r && styles.optionSelected]}
            onPress={() => update("totalRounds", r)}
          >
            <Text style={[styles.optionText, config.totalRounds === r && styles.optionTextSelected]}>
              {r}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* INFO TIEMPO */}
      <Text style={styles.info}>
        Tiempo para responder: {TIME_PER_OPERATION[config.difficulty]} segundos
      </Text>

      <TouchableOpacity style={styles.btnStart} onPress={handleStart}>
        <Text style={styles.btnText}>¡Jugar!</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Volver</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:           { padding: 24, backgroundColor: "#f5f5f5", flexGrow: 1 },
  title:               { fontSize: 28, fontWeight: "bold", color: "#07acf8", marginBottom: 24, textAlign: "center" },
  label:               { fontSize: 16, fontWeight: "bold", color: "#333", marginBottom: 10, marginTop: 20 },
  row:                 { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  column:              { gap: 10 },
  option:              { borderWidth: 2, borderColor: "#07acf8", borderRadius: 10, padding: 12, minWidth: 80, alignItems: "center" },
  optionSelected:      { backgroundColor: "#07acf8" },
  optionText:          { color: "#07acf8", fontWeight: "bold" },
  optionTextSelected:  { color: "#fff" },
  info:                { marginTop: 24, fontSize: 15, color: "#666", textAlign: "center" },
  btnStart:            { backgroundColor: "#07acf8", padding: 16, borderRadius: 12, alignItems: "center", marginTop: 32 },
  btnText:             { color: "#fff", fontSize: 20, fontWeight: "bold" },
  back:                { color: "#07acf8", textAlign: "center", marginTop: 16, fontSize: 16 },
});