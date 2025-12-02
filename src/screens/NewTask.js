import React, { useState } from 'react';
import { Text, View, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

const NewTask = ({ navigation, route }) => {
  const { addTask } = route.params;
  const [taskTitle, setTaskTitle] = useState('');

  const handleSave = () => {
    if (taskTitle.trim() === '') return;
    addTask(taskTitle.trim());
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>New Task</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter task title"
        value={taskTitle}
        onChangeText={setTaskTitle}
      />

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Save Task</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F7F7F7',
  },
  header: {
    fontSize: 28,
    marginBottom: 20,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    fontSize: 18,
    borderColor: '#ddd',
    borderWidth: 1,
    marginBottom: 20,
  },
  saveButton: {
    backgroundColor: '#4A90E2',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '500',
  }
});

export default NewTask;
