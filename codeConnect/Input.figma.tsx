import figma from '@figma/code-connect';
import { Input } from 'packages/react/src/components/input/input';

/**
 * Code Connect mapping for Input
 */
figma.connect(Input, '<FIGMA_INPUT>', {
  props: {
      orientation: figma.enum('orientation', { 'vertical': 'vertical' }),
      size: figma.enum('size', { '2xl': '2xl', '2xs': '2xs', 'lg': 'lg', 'md': 'md', 'sm': 'sm', 'xl': 'xl', 'xs': 'xs' }),
      state: figma.enum('state', { 'default': 'default', 'disabled': 'disabled', 'focus': 'focus' }),
      type: figma.enum('type', { 'addonLeft': 'addonLeft', 'addonRight': 'addonRight', 'default': 'default' }),
      variant: figma.enum('variant', { 'flushed': 'flushed', 'outline': 'outline', 'subtle': 'subtle' }),
      placeholder: figma.instance('placeholder'),
      iconStart: figma.instance('iconStart'),
  },
  example: (props) => {
    const { orientation, size = "md", state, type = "default", variant = "outline", placeholder, iconStart } = props || {};
    return (
      <Input orientation={orientation} size={size} state={state} type={type} variant={variant} placeholder={placeholder}>{iconStart}</Input>
    );
  },
});