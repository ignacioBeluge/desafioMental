import React, { useEffect, useState, useRef } from "react";
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from "react-native";
import { useGame } from "../context/GameContext";
import { generateOperation } from "../engine/operations";
import { calculatePoints } from "../engine/scoring";
import { TIME_PER_OPERATION } from "../constants/game";

export default function GameScreen({ navigation }) {
  const { config, addResult } = useGame();

  const [operation, setOperation]       = useState(null);
  const [currentRound, setCurrentRound] = useState(1);
  const [timeLeft, setTimeLeft]         = useState(0);
  const [answer, setAnswer]             = useState("");
  const [startTime, setStartTime]       = useState(null);

  const timerRef         = useRef(null);
  const pendingNav       = useRef(null);
  const shouldTimeoutRef = useRef(false);
  const maxTime          = TIME_PER_OPERATION[config.difficulty];
  const isEndless        = config.mode === "endless";

  // Ejecuta navegación pendiente fuera del ciclo de render
  useEffect(() => {
    if (pendingNav.current) {
      navigation.navigate(pendingNav.current);
      pendingNav.current = null;
    }
  });

  // Carga una nueva operación
  const loadOperation = () => {
    const op = generateOperation(config.difficulty);
    setOperation(op);
    setAnswer("");
    setTimeLeft(maxTime);
    setStartTime(Date.now());
  };

  // Arranca el juego al montar la pantalla
  useEffect(() => {
    loadOperation();
    return () => clearInterval(timerRef.current);
  }, []);

  // Maneja el timer
  useEffect(() => {
    if (!operation) return;
    shouldTimeoutRef.current = false;

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          shouldTimeoutRef.current = true;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [operation]);

  // Detecta cuando se agotó el tiempo y actúa fuera del render
  useEffect(() => {
    if (timeLeft === 0 && shouldTimeoutRef.current) {
      shouldTimeoutRef.current = false;
      const points = calculatePoints(false, true, 0, maxTime);
      addResult({ correct: false, timeout: true, pointsEarned: points, timeMs: maxTime * 1000 });
      goNextOrEnd(currentRound);
    }
  }, [timeLeft]);

  // Avanza a la siguiente ronda o termina
  const goNextOrEnd = (round) => {
    const nextRound = round + 1;
    if (!isEndless && nextRound > config.totalRounds) {
      pendingNav.current = "Results";
    } else {
      setCurrentRound(nextRound);
      loadOperation();
    }
  };

  // Verifica la respuesta según el modo
  const handleAnswer = (userAnswer) => {
    clearInterval(timerRef.current);
    shouldTimeoutRef.current = false;
    const elapsed = Date.now() - startTime;
    let isCorrect = false;

    if (config.mode === "classic") {
      isCorrect = parseInt(userAnswer) === operation.correctAnswer;
    } else if (config.mode === "truefalse") {
      const shown = operation.displayAnswer === operation.correctAnswer;
      isCorrect = userAnswer === shown;
    } else if (config.mode === "multichoice") {
      isCorrect = userAnswer === operation.correctAnswer;
    } else if (config.mode === "endless") {
      isCorrect = parseInt(userAnswer) === operation.correctAnswer;
    }

    const points = calculatePoints(isCorrect, false, elapsed, maxTime);
    addResult({ correct: isCorrect, timeout: false, pointsEarned: points, timeMs: elapsed });

    if (isEndless && !isCorrect) {
      pendingNav.current = "Results";
      return;
    }

    goNextOrEnd(currentRound);
  };

  if (!operation) return null;

  const progress = timeLeft / maxTime;

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.roundText}>
          {isEndless ? `Ronda ${currentRound}` : `${currentRound} / ${config.totalRounds}`}
        </Text>
        <Text style={styles.modeText}>{config.mode.toUpperCase()}</Text>
      </View>

      {/* BARRA DE TIEMPO */}
      <View style={styles.timerBarBg}>
        <View style={[styles.timerBarFill, {
          width: `${progress * 100}%`,
          backgroundColor: progress > 0.5 ? "#4caf50" : progress > 0.25 ? "#ff9800" : "#f44336"
        }]} />
      </View>
      <Text style={styles.timerText}>{timeLeft}s</Text>

      {/* OPERACIÓN */}
      <Text style={styles.question}>{operation.question} = ?</Text>

      {/* MODO CLÁSICO Y ENDLESS */}
      {(config.mode === "classic" || config.mode === "endless") && (
        <View style={styles.classicContainer}>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={answer}
            onChangeText={setAnswer}
            placeholder="Tu respuesta..."
            autoFocus
          />
          <TouchableOpacity style={styles.btnConfirm} onPress={() => handleAnswer(answer)}>
            <Text style={styles.btnText}>Confirmar</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* MODO VERDADERO / FALSO */}
      {config.mode === "truefalse" && (
        <View>
          <Text style={styles.displayAnswer}>{operation.displayAnswer}</Text>
          <View style={styles.tfRow}>
            <TouchableOpacity style={[styles.tfBtn, { backgroundColor: "#4caf50" }]} onPress={() => handleAnswer(true)}>
              <Text style={styles.btnText}>✅ Verdadero</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.tfBtn, { backgroundColor: "#f44336" }]} onPress={() => handleAnswer(false)}>
              <Text style={styles.btnText}>❌ Falso</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* MODO MÚLTIPLE CHOICE */}
      {config.mode === "multichoice" && (
        <View style={styles.mcContainer}>
          {operation.options.map((opt, i) => (
            <TouchableOpacity key={i} style={styles.mcBtn} onPress={() => handleAnswer(opt)}>
              <Text style={styles.mcText}>{opt}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container:        { flex: 1, backgroundColor: "#f5f5f5", padding: 24 },
  header:           { flexDirection: "row", justifyContent: "space-between", marginBottom: 16 },
  roundText:        { fontSize: 18, fontWeight: "bold", color: "#333" },
  modeText:         { fontSize: 14, color: "#07acf8", fontWeight: "bold" },
  timerBarBg:       { height: 12, backgroundColor: "#ddd", borderRadius: 6, marginBottom: 8 },
  timerBarFill:     { height: 12, borderRadius: 6 },
  timerText:        { textAlign: "right", color: "#666", marginBottom: 32 },
  question:         { fontSize: 48, fontWeight: "bold", textAlign: "center", color: "#07acf8", marginBottom: 40 },
  classicContainer: { gap: 12 },
  input:            { backgroundColor: "#fff", padding: 14, borderRadius: 10, fontSize: 24, textAlign: "center", borderWidth: 2, borderColor: "#07acf8" },
  btnConfirm:       { backgroundColor: "#07acf8", padding: 16, borderRadius: 12, alignItems: "center" },
  btnText:          { color: "#fff", fontSize: 18, fontWeight: "bold" },
  displayAnswer:    { fontSize: 48, fontWeight: "bold", textAlign: "center", color: "#333", marginBottom: 24 },
  tfRow:            { flexDirection: "row", gap: 16 },
  tfBtn:            { flex: 1, padding: 20, borderRadius: 12, alignItems: "center" },
  mcContainer:      { gap: 12 },
  mcBtn:            { backgroundColor: "#fff", borderWidth: 2, borderColor: "#07acf8", padding: 18, borderRadius: 12, alignItems: "center" },
  mcText:           { fontSize: 22, fontWeight: "bold", color: "#07acf8" },
});