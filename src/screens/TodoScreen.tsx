import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    Pressable,
    FlatList,
    StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/AntDesign';

export default function TodoScreen() {
    const [task, setTask] = useState('');
    const [todos, setTodos] = useState<string[]>([]);

    const addTask = () => {
        if (!task.trim()) return;
        setTodos(prev => [...prev, task]);
        setTask('');
    };

    const deleteTask = (index: number) => {
        setTodos(prev => prev.filter((_, i) => i !== index));
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Todo App</Text>

            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Enter task"
                    value={task}
                    onChangeText={setTask}
                />

                <Pressable style={styles.button} onPress={addTask}>
                    <Text style={styles.buttonText}>Add</Text>
                </Pressable>
            </View>

            <FlatList
                data={todos}
                keyExtractor={(_, index) => index.toString()}
                renderItem={({ item, index }) => (
                    <Pressable onPress={() => deleteTask(index)}>
                        <View style={styles.todoItem}>
                            <Text>{item}</Text>
                            <Icon name="delete" size={24} color="red" />
                        </View>
                    </Pressable>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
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
        borderColor: '#ddd',
        paddingHorizontal: 14,
        borderRadius: 10,
        height: 50,
    },
    button: {
        backgroundColor: '#111',
        paddingHorizontal: 20,
        justifyContent: 'center',
        borderRadius: 10,
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600',
    },
    todoItem: {
        flex:1,
        flexDirection: 'row',
        justifyContent: "space-between",
        padding: 16,
        backgroundColor: '#f4f4f4',
        borderRadius: 10,
        marginBottom: 10,
    },
});