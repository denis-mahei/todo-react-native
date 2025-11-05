import { StyleSheet, View } from 'react-native';
import { COLORS } from '@/constants/ui';
import StyledButton from '@/components/StyledButton';
import StyledTextInput from '@/components/StyledTextInput';
import { useState } from 'react';

type TodoCreatorProps = {
  onAddTodo: (text: string) => void;
};

const TodoCreator = ({ onAddTodo }: TodoCreatorProps) => {
  const [text, setText] = useState('');
  const [inputError, setInputError] = useState(false);

  const onPressAdd = () => {
    if (!text) {
      setInputError(true);
      return;
    }
    onAddTodo(text);
    setText('');
  };

  return (
    <View style={styles.inputContainer}>
      <StyledTextInput
        placeholder="Type here..."
        value={text}
        onChangeText={setText}
      />
      <StyledButton label="Add ToDo" onPress={onPressAdd} />
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    margin: 10,
    gap: 10,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    borderColor: COLORS.PRIMARY_ACTIVE_BUTTON,
    color: COLORS.PRIMARY_TEXT,
  },
});

export default TodoCreator;
