import figma from '@figma/code-connect';
import { ColorSwatch } from 'packages/react/src/components/color-swatch';

/**
 * Code Connect mapping for ColorSwatch
 */
figma.connect(ColorSwatch, '<FIGMA_COLORSWATCH>', {
  props: {
      shape: figma.enum('shape', { 'circle': 'circle', 'rounded': 'rounded', 'square': 'square' }),
      size: figma.enum('size', { '2xl': '2xl', '2xs': '2xs', 'lg': 'lg', 'md': 'md', 'sm': 'sm', 'xl': 'xl', 'xs': 'xs' }),
  },
  example: (props) => {
    const { shape = "rounded", size = "md" } = props || {};
    return (
      <ColorSwatch shape={shape} size={size}></ColorSwatch>
    );
  },
});