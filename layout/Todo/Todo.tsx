import StyledText from '@/components/StyledText';
import { StyleSheet, View } from 'react-native';
import { COLORS } from '@/constants/ui';
import StyledButton from '@/components/StyledButton';
import StyledCheckbox from '@/components/StyledCheckbox';

type TodoProps = {
  text: string;
  isCompleted: boolean;
};

const Todo = ({ text, isCompleted }: TodoProps) => {
  return (
    <View style={[styles.container]}>
      <View style={styles.checkedContainer}>
        <StyledCheckbox checked={isCompleted} onCheck={() => {}} />
        <StyledText
          style={{
            textDecorationLine: isCompleted ? 'line-through' : 'none',
            opacity: isCompleted ? 0.4 : 1,
          }}
        >
          {text}
        </StyledText>
      </View>
      <View style={styles.controlsContainer}>
        <StyledButton icon="pencil" size="small" />
        <StyledButton icon="trash" size="small" variant="delete" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    marginVertical: 8,
    backgroundColor: COLORS.SECONDARY_BACKGROUND,
  },
  controlsContainer: {
    gap: 5,
    flexDirection: 'row',
  },
  checkedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
});

export default Todo;
