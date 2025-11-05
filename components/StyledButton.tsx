import {
  TouchableOpacity,
  StyleSheet,
  TouchableOpacityProps,
} from 'react-native';
import StyledText from '@/components/StyledText';
import { COLORS } from '@/constants/ui';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';

type StyledButtonProps = TouchableOpacityProps & {
  label?: string;
  icon?: React.ComponentProps<typeof Ionicons>['name'];
  size?: 'default' | 'large' | 'small';
  variant?: 'primary' | 'delete';
};

const StyledButton = ({
  label,
  icon,
  size = 'default',
  variant = 'primary',
  ...props
}: StyledButtonProps) => {
  return (
    <TouchableOpacity
      {...props}
      style={[
        styles.base,
        //Size's
        size === 'small' ? styles.small : null,
        //Variant's
        variant === 'delete' ? styles.delete : null,
      ]}
    >
      {label && <StyledText>{label}</StyledText>}
      {icon && <Ionicons name={icon} size={14} color={COLORS.PRIMARY_TEXT} />}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    backgroundColor: COLORS.PRIMARY_ACTIVE_BUTTON,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    borderWidth: 1,
  },
  small: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  delete: {
    backgroundColor: COLORS.PRIMARY_RED
  }
});

export default StyledButton;
