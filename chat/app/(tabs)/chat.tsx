import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TextInput, Button , KeyboardAvoidingView, Platform } from "react-native";
import { db } from "../../config/firebase";
import { collection, addDoc, query, orderBy, onSnapshot, where } from "firebase/firestore";
import { useAuth } from "../../context/AuthContext";
import { useRoute } from "@react-navigation/native";

export default function ChatScreen() {
  const route = useRoute();
  const { contactUid, contactName } = route.params;
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");


  useEffect(() => {
    if (!user || !contactUid) {
        return;
    }

    const message = collection(db, "messages");
    const q = query(
      message,
      where("participants", "array-contains", user.uid),
      orderBy("timestamp")
    );
    const unsub = onSnapshot(q, snapshot => {
      const filtered = snapshot.docs
        .map(doc => ({ id: doc.id, ...doc.data() }))
        .filter(
          msg =>
            (msg.senderId === user.uid && msg.receiverId === contactUid) ||
            (msg.senderId === contactUid && msg.receiverId === user.uid)
        );
      setMessages(filtered);
    });
    return unsub;

  }, [user, contactUid]);


  if (!user) {
    return null;
  }

  const handleSend = async () => {
    if (!text || !user || !contactUid) {
        return;
    }
    
    await addDoc(collection(db, "messages"), {
      text,
      senderId: user.uid,
      receiverId: contactUid,
      participants: [user.uid, contactUid],
      timestamp: Date.now(),
    });
    setText("");
  };

  if (!contactUid || !user.uid) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Select a contact from the Contacts tab to start chatting.</Text>
      </View>
    );
  }

  return (

    <KeyboardAvoidingView 
      style={{ flex: 1, padding: 16 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}
      >
      <Text style={{ 
        fontWeight: "bold", 
        fontSize: 18, 
        marginBottom: 8 
        }}> {contactName} </Text>
        
      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={{
            alignSelf: item.senderId === user.uid ? "flex-end" : "flex-start",
            backgroundColor: item.senderId === user.uid ? "#d1e7dd" : "#fcdedeff",
            marginVertical: 5,
            borderRadius: 10,
            maxWidth: "80%",
            padding: 8,
          }}>
            <Text>{item.text}</Text>
          </View>
        )}
      />
      <KeyboardAvoidingView style={{ flexDirection: "row"}}>
        <TextInput
          style={{ flex: 1, borderWidth: 1, borderRadius: 10, padding: 8 }}
          value={text}
          onChangeText={setText}
          placeholder="Type a message"
          placeholderTextColor="#888"
        />
        <Button title="Send" onPress={handleSend} disabled={!text} />
      </KeyboardAvoidingView>
    </KeyboardAvoidingView>
  );
}