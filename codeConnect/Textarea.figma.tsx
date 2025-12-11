import figma from '@figma/code-connect';
import { Textarea } from 'packages/react/src/components/textarea/textarea';

/**
 * Code Connect mapping for Textarea
 */
figma.connect(Textarea, '<FIGMA_TEXTAREA>', {
  props: {
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm', 'xl': 'xl', 'xs': 'xs' }),
      state: figma.enum('state', { 'Default': 'Default', 'Disabled': 'Disabled', 'Focus': 'Focus' }),
      variant: figma.enum('variant', { 'flushed': 'flushed', 'outline': 'outline', 'subtle': 'subtle' }),
      placeholder: figma.instance('placeholder'),
  },
  example: (props) => {
    const { size = "md", state, variant = "outline", placeholder } = props || {};
    return (
      <Textarea size={size} state={state} variant={variant} placeholder={placeholder}></Textarea>
    );
  },
});