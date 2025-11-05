import type { ITodo } from '@/types/todo';
import { FlatList, View, StyleSheet } from 'react-native';
import Todo from '../Todo/Todo';

type TodoListProps = {
  todos: ITodo[];
};

const TodoList = ({ todos }: TodoListProps) => {
  return (
    <View style={styles.containerList}>
      <FlatList
        data={todos}
        renderItem={({ item }) => (
          <Todo text={item.text} isCompleted={item.completed} />
        )}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 70 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  containerList: {
    flex: 1,
  },
});

export default TodoList;
