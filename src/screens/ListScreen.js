import React, { useState } from 'react';
import { Text, StyleSheet, View, Button, FlatList, TouchableOpacity } from "react-native";

const ListScreen = ({ navigation }) => {
  const [toDoList, setToDoList] = useState([
    { id: '1', title: 'Clean the house', done: false },
    { id: '2', title: 'Work', done: false },
  ]);

  const addTask = (title) => {
    const newTask = { id: Date.now().toString(), title, done: false };
    setToDoList(prev => [...prev, newTask]);
  };

  const toggleDone = (id) => {
    setToDoList(prev =>
      prev.map(task =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const pending = toDoList.filter(t => !t.done);
  const completed = toDoList.filter(t => t.done);

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.item} onPress={() => toggleDone(item.id)}>
      <Text style={[styles.checkbox, item.done && styles.checked]}>
        {item.done ? "✔" : "○"}
      </Text>
      <Text style={[styles.text, item.done && styles.done]}>
        {item.title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={styles.header}>To Do</Text>


      <Button
        title="Add Task"
        onPress={() => navigation.navigate("NewTask", { addTask })}
      />

      <Text style={styles.section}>Pending</Text>
      <FlatList
        data={pending}
        keyExtractor={item => item.id}
        renderItem={renderItem}
      />

      <Text style={styles.section}>Completed</Text>
      <FlatList
        data={completed}
        keyExtractor={item => item.id}
        renderItem={renderItem}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  header: { fontSize: 28, marginBottom: 16 },
  section: { fontSize: 22, marginTop: 20, marginBottom: 8 },
  text: { fontSize: 20 },
  done: { textDecorationLine: "line-through", color: "#888" },
  item: { flexDirection: "row", alignItems: "center", padding: 12, borderBottomWidth: 1, borderBottomColor: "#ccc" },
  checkbox: { fontSize: 20, width: 30 },
  checked: { color: "green" }
});

export default ListScreen;
