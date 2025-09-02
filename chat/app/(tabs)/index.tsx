import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, FlatList, Button } from "react-native";
import { db } from "../../config/firebase";
import { collection, getDocs } from "firebase/firestore";
import { useAuth } from "../../context/AuthContext";
import { useNavigation } from "@react-navigation/native";

export default function ContactsScreen() {
  const [contacts, setContacts] = useState([]);
  const { user, logout } = useAuth();
  const navigation = useNavigation();


  useEffect(() => {
    if (!user) {
      setContacts([]);
      return;
    }
    const fetchContacts = async () => {
      const query = await getDocs(collection(db, "contacts"));
      const contactList = query.docs.map(doc => ({ 
              id: doc.id, ...doc.data() 
            })
          );
      const filteredContacts = contactList.filter(contact => 
        contact.uid !== user.uid
      );
      setContacts(filteredContacts);
    };

    fetchContacts()

  }, [user]);

  if (!user) {
    return null;
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Button title="Logout" onPress={() => {
        setContacts([]); 
        logout();
      }
      } />
      <Text style={{ fontSize: 18, marginVertical: 16 }}>Contacts</Text>
      <FlatList
        data={contacts}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          item && item.uid ? (
          <TouchableOpacity
            style={{ padding: 16, borderBottomWidth: 1 }}
            onPress={() => navigation.navigate("chat", { contactUid: item.uid, contactName: item.name })}
          >
            <Text>{item.name || item.email}</Text>
          </TouchableOpacity>
          ): null  
        )}
      />
    </View>
  );
}