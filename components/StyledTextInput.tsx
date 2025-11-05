import { TextInput, TextInputProps, StyleSheet } from 'react-native';
import { COLORS } from '@/constants/ui';

type StyledTextInputProps = TextInputProps;

const StyledTextInput = ({ ...props }: StyledTextInputProps) => {
  return (
    <TextInput
      style={[styles.input, props.style]}
      {...props}
      placeholderTextColor={COLORS.PLACEHOLDER}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    color: COLORS.PRIMARY_TEXT,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.PRIMARY_BORDER,
  },
});

export default StyledTextInput;
