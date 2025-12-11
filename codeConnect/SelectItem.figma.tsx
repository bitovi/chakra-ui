import figma from '@figma/code-connect';
import { SelectItem } from 'packages/react/src/components/select/select';

/**
 * Code Connect mapping for Select.Item
 */
figma.connect(SelectItem, '<FIGMA_SELECT_ITEM>', {
  props: {
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm', 'xs': 'xs' }),
      state: figma.enum('state', { 'default': 'default', 'hover': 'hover' }),
  },
  example: (props) => {
    const { size = "md", state = "default" } = props || {};
    return (
      <SelectItem size={size} state={state}></SelectItem>
    );
  },
});