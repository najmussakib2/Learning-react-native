import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    Pressable,
    FlatList,
    StyleSheet,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

type Todo = {
  id: string;
  title: string;
  completed: boolean;
};
export default function TodoScreen() {
    const [task, setTask] = useState('');
    const [darkMode, setDarkMode] = useState(false);
    const [todos, setTodos] = useState<Todo[]>([]);

    const addTask = () => {
        if (!task.trim()) return;
        setTodos(prev => [...prev, { id: Date.now().toString(), title: task, completed: false }]);
        setTask('');
    };

    const deleteTask = (index: number) => {
        setTodos(prev => prev.filter((_, i) => i !== index));
    };

    return (
        <View style={[styles.container, { backgroundColor: darkMode ? '#333' : '#fff' }]}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={[styles.title, { color: darkMode ? '#fff' : '#000' }]}>Todo App</Text>
                <Pressable onPress={() => setDarkMode(!darkMode)}>
                    <Text style={[styles.buttonText, { color: darkMode ? '#fff' : '#000' }]}>
                        {darkMode ? 'Light Mode' : 'Dark Mode'}
                    </Text>
                </Pressable>
            </View>


            <View style={styles.inputContainer}>
                <TextInput
                    style={[styles.input, { backgroundColor: '#fff' }]}
                    placeholder="Enter task"
                    value={task}
                    onChangeText={setTask}
                />

                <Pressable style={[styles.button, { backgroundColor: darkMode ? '#fff' : '#111' }]} onPress={addTask}>
                    <Text style={[styles.buttonText, { color: darkMode ? '#111' : '#fff' }]}>Add</Text>
                </Pressable>
            </View>

            {
                todos.length > 0 ? (
                    <FlatList
                        data={todos}
                        keyExtractor={(_, index) => index.toString()}
                        renderItem={({ item, index }) => (
                            <View style={[styles.todoItem, { backgroundColor: darkMode ? '#555' : '#f4f4f4' }]}>
                                <Text style={{ color: darkMode ? '#fff' : '#000' }}>{item.title}</Text>
                                <Pressable onPress={() => deleteTask(index)}>
                                    <MaterialIcons name="delete" size={24} color="red" />
                                </Pressable>
                            </View>
                        )}
                    />
                ) : (
                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                        <Text style={{ color: darkMode ? '#fff' : '#000' }}>No tasks to display</Text>
                    </View>

                )
            }
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        paddingTop: 60,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        marginBottom: 20,
    },
    inputContainer: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 20,
    },
    input: {
        flex: 1,
        borderWidth: 1,
        paddingHorizontal: 14,
        borderRadius: 10,
        height: 50,
    },
    button: {
        paddingHorizontal: 20,
        justifyContent: 'center',
        borderRadius: 10,
    },
    buttonText: {
        fontWeight: '600',
    },
    todoItem: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: "space-between",
        padding: 16,
        borderRadius: 10,
        marginBottom: 10,
    },
});