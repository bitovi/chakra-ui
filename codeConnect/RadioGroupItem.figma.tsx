import figma from '@figma/code-connect';
import { RadioGroupItem } from 'packages/react/src/components/radio-group/radio-group';

/**
 * Code Connect mapping for radio
 */
figma.connect(RadioGroupItem, '<FIGMA_RADIO>', {
  props: {
      isDisabled: figma.enum('isDisabled', { 'no': 'no', 'yes': 'yes' }),
      size: figma.enum('size', { 'lg': 'lg', 'md (default)': 'md (default)', 'sm': 'sm', 'xs': 'xs' }),
      description: figma.instance('description'),
  },
  example: (props) => {
    const { isDisabled, size = "md", description } = props || {};
    return (
      <RadioGroupItem isDisabled={isDisabled} size={size} description={description}></RadioGroupItem>
    );
  },
});