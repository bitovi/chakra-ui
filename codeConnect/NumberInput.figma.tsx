import figma from '@figma/code-connect';
import { NumberInputRoot, NumberInputInput, NumberInputControl, NumberInputIncrementTrigger, NumberInputDecrementTrigger } from 'packages/react/src/components/number-input/number-input';

/**
 * Code Connect mapping for NumberInput
 */
figma.connect(NumberInputRoot, '<FIGMA_NUMBERINPUT>', {
  props: {
      orientation: figma.enum('orientation', { 'sm': 'sm', 'vertical': 'vertical' }),
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm', 'xs': 'xs' }),
      state: figma.enum('state', { 'default': 'default', 'disabled': 'disabled', 'error': 'error', 'false': 'false', 'focus': 'focus' }),
      variant: figma.enum('variant', { 'filled': 'filled', 'Flushed': 'Flushed', 'outline': 'outline' }),
      value: figma.instance('value'),
  },
  example: (props) => {
    const { orientation, size = "md", state, variant = "outline", value } = props || {};
    return (
      <NumberInputRoot orientation={orientation} size={size} state={state} variant={variant} value={value}></NumberInputRoot>
    );
  },
});