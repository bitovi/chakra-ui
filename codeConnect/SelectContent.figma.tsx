import figma from '@figma/code-connect';
import { SelectContent } from 'packages/react/src/components/select/select';

/**
 * Code Connect mapping for Select.Content
 */
figma.connect(SelectContent, '<FIGMA_SELECT_CONTENT>', {
  props: {
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm', 'xs': 'xs' }),
  },
  example: (props) => {
    const { size = "md" } = props || {};
    return (
      <SelectContent size={size}></SelectContent>
    );
  },
});