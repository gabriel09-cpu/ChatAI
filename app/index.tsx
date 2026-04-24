import {
  Button,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  View
} from "react-native";
import { styles } from "./style";
import { useState, useEffect } from "react";

export default function Index() {

  const [input, setInput] = useState("");
  const [message, setMessage] = useState<{ role: string; content: string }[]>(
    [],
  );

  async function sendMessage() {
    if (!input.trim()) return

    const userMessage = {
      role: "user",
      content: input
    };

    setMessage((prev) => [...prev, userMessage]);
    setInput("");
  }


  return (

    <KeyboardAvoidingView style={styles.keyboard}
      behavior={Platform.OS === "android" ? "height" : "padding"}
      keyboardVerticalOffset={Platform.OS === "android" ? 40 : 70}>
      <View style={styles.container}>
        <ScrollView style={styles.chat}>
          <Text></Text>
        </ScrollView>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Mensagem..."></TextInput>
          <Button title="Enviar"></Button>
        </View>

      </View>
    </KeyboardAvoidingView>
  );
}
