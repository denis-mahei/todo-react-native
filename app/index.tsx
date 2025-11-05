import { StatusBar, View, StyleSheet } from 'react-native';
import Header from '@/layout/Header';
import { COLORS } from '@/constants/ui';
import type { ITodo } from '@/types/todo';
import React, { useState } from 'react';
import TodoList from '@/layout/TodoList/TodoList';
import TodoCreator from '@/layout/TodoCreator/TodoCreator';

const initialTodos: ITodo[] = [
  { id: 1, text: 'Buy coffee', completed: true },
  { id: 2, text: 'Finish React Native lesson', completed: true },
  { id: 3, text: 'Go for a walk', completed: false },
  { id: 4, text: 'Call mom', completed: false },
  { id: 5, text: 'Read 10 pages of a book', completed: true },
];

export default function Index() {
  const [todos, setTodos] = useState<ITodo[]>(initialTodos);

  const addNewTodo = (text: ITodo['text']) => {
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
  };

  const completedTodos = todos.filter((t) => t.completed);
  return (
    <View style={styles.container}>
      <StatusBar barStyle={'light-content'} />
      <Header
        totalTodos={todos.length}
        completedTodos={completedTodos.length}
      />
      <TodoCreator onAddTodo={addNewTodo} />
      <TodoList todos={todos} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.PRIMARY_BACKGROUND,
  },
});
