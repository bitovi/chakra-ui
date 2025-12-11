import figma from '@figma/code-connect';
import { ColorPickerControl } from 'packages/react/src/components/color-picker/color-picker';

/**
 * Code Connect mapping for ColorPickerControl
 */
figma.connect(ColorPickerControl, '<FIGMA_COLORPICKERCONTROL>', {
  props: {
      size: figma.enum('size', { '2xl': '2xl', '2xs': '2xs', 'lg': 'lg', 'md': 'md', 'sm': 'sm', 'xl': 'xl', 'xs': 'xs' }),
      variant: figma.enum('variant', { 'outline': 'outline', 'subtle': 'subtle' }),
      placeholder: figma.instance('placeholder'),
      iconStart: figma.instance('iconStart'),
  },
  example: (props) => {
    const { size = "md", variant = "outline", placeholder, iconStart } = props || {};
    return (
      <ColorPickerControl size={size} variant={variant} placeholder={placeholder}>{iconStart}</ColorPickerControl>
    );
  },
});