import figma from '@figma/code-connect';
import { PinInputRoot, PinInputControl, PinInputInput, PinInputLabel } from 'packages/react/src/components/pin-input/pin-input';

/**
 * Code Connect mapping for PinInput
 */
figma.connect(PinInputRoot, '<FIGMA_PININPUT>', {
  props: {
      orientation: figma.enum('orientation', { 'vertical': 'vertical' }),
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm', 'xs': 'xs' }),
      state: figma.enum('state', { 'default': 'default', 'disabled': 'disabled', 'error': 'error', 'focus': 'focus' }),
      variant: figma.enum('variant', { 'outline': 'outline' }),
  },
  example: (props) => {
    const { orientation, size = "md", state, variant = "outline" } = props || {};
    return (
      <PinInputRoot orientation={orientation} size={size} state={state} variant={variant}></PinInputRoot>
    );
  },
});