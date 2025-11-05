import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '@/constants/ui';

type StyledCheckboxProps = {
  checked: boolean;
  onCheck: () => void;
};

const StyledCheckbox: React.FC<StyledCheckboxProps> = ({
  checked,
  onCheck,
}) => {
  return (
    <TouchableOpacity>
      <Ionicons
        name={checked ? 'checkmark-circle' : 'ellipse-outline'}
        size={14}
        color={checked ? COLORS.SUCCESS : COLORS.PRIMARY_BORDER}
      />
    </TouchableOpacity>
  );
};

export default StyledCheckbox;
