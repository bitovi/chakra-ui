import figma from '@figma/code-connect';
import { CheckboxRoot, CheckboxLabel, CheckboxControl } from 'packages/react/src/components/checkbox/checkbox';

/**
 * Code Connect mapping for Checkbox
 */
figma.connect(CheckboxRoot, '<FIGMA_CHECKBOX>', {
  props: {
      disabled: figma.enum('disabled', { 'no': 'no', 'yes': 'yes' }),
      size: figma.enum('size', { 'lg': 'lg', 'md (default)': 'md (default)', 'sm': 'sm', 'xs': 'xs' }),
      description: figma.instance('description'),
  },
  example: (props) => {
    const { disabled = false, size = "md", description } = props || {};
    return (
      <CheckboxRoot disabled={disabled} size={size} description={description}></CheckboxRoot>
    );
  },
});