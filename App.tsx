import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  TextInput,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  ListRenderItem // Import specific type for FlatList rendering
} from 'react-native';

// 1. Definition of the Data Structure (Interface)
// This matches the TypeScript structure shown in the slides.
interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot'; // Union type for stricter type safety
}

export default function App() {
  // 2. State Initialization with Types
  // We explicitly tell useState that this is an array of Message objects (<Message[]>).
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: 'Bienvenue dans le MiniChat !', sender: 'bot' }
  ]);
  
  const [inputText, setInputText] = useState<string>('');

  // 3. Effect for Auto-Reply
  useEffect(() => {
    const lastMessage = messages[messages.length - 1];

    if (lastMessage && lastMessage.sender === 'user') {
      
      const timer = setTimeout(() => {
        const botReply: Message = {
          id: Date.now().toString(),
          text: "J'ai bien reçu ton message ! 🤖",
          sender: 'bot',
        };
        
        setMessages((prevMessages) => [...prevMessages, botReply]);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [messages]);

  // 4. Typed Handler Function
  const handleSend = () => {
    if (inputText.trim().length > 0) {
      const newMessage: Message = {
        id: Date.now().toString(),
        text: inputText,
        sender: 'user',
      };
      setMessages([...messages, newMessage]); 
      setInputText('');
    }
  };

  // 5. Typed RenderItem
  // We type the parameter to ensure 'item' has the properties of Message
  const renderItem: ListRenderItem<Message> = ({ item }) => (
    <View style={[
      styles.bubble, 
      item.sender === 'user' ? styles.rightBubble : styles.leftBubble
    ]}>
      <Text style={[
        styles.messageText, 
        item.sender === 'user' ? styles.rightText : styles.leftText
      ]}>
        {item.text}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={messages}
        renderItem={renderItem}
        keyExtractor={(item) => item.id} // TS knows 'item' is a Message here
        contentContainerStyle={styles.listContent}
      />

      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Tapez votre message..."
            placeholderTextColor="#999"
          />
          <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
            <Text style={styles.sendButtonText}>Envoyer</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F7F7' },
  listContent: { padding: 15 },
  bubble: { padding: 12, borderRadius: 20, marginBottom: 10, maxWidth: '80%' },
  leftBubble: { alignSelf: 'flex-start', backgroundColor: '#E9E9EB', borderBottomLeftRadius: 2 },
  rightBubble: { alignSelf: 'flex-end', backgroundColor: '#007AFF', borderBottomRightRadius: 2 },
  leftText: { color: '#000' },
  rightText: { color: '#FFF' },
  messageText: { fontSize: 16 },
  inputContainer: { flexDirection: 'row', padding: 10, backgroundColor: '#FFF', borderTopWidth: 1, borderTopColor: '#EEE', alignItems: 'center' },
  input: { flex: 1, height: 40, backgroundColor: '#F0F0F0', borderRadius: 20, paddingHorizontal: 15, marginRight: 10 },
  sendButton: { backgroundColor: '#007AFF', paddingVertical: 8, paddingHorizontal: 15, borderRadius: 20 },
  sendButtonText: { color: '#FFF', fontWeight: 'bold' },
});