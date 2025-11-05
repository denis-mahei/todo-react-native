import { View, StyleSheet } from 'react-native';
import StyledText from '@/components/StyledText';
import { COLORS } from '@/constants/ui';

type HeaderProps = {
  totalTodos: number;
  completedTodos: number;
};

const Header = ({ totalTodos, completedTodos }: HeaderProps) => {
  const date = new Date(Date.now());
  const options: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerMainContent}>
        <StyledText>ToDo</StyledText>
        <StyledText>{date.toLocaleDateString('en-US', options)}</StyledText>
      </View>
      <StyledText>
        Completed: {completedTodos} / {totalTodos}
      </StyledText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 80,
    paddingBottom: 15,
    paddingHorizontal: 20,
    backgroundColor: COLORS.SECONDARY_BACKGROUND,
  },
  headerMainContent: {
    marginBottom: 20,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
  },
});

export default Header;
