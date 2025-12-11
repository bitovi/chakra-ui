import figma from '@figma/code-connect';
import { Button } from 'packages/react/src/components/button/button';

/**
 * Code Connect mapping for Button
 */
figma.connect(Button, '<FIGMA_BUTTON>', {
  props: {
      colorPalette: figma.enum('colorPalette', { 'blue': 'blue', 'cyan': 'cyan', 'gray': 'gray', 'green': 'green', 'orange': 'orange', 'pink': 'pink', 'purple': 'purple', 'red': 'red', 'teal': 'teal', 'yellow': 'yellow' }),
      size: figma.enum('size', { '2xl': '2xl', '2xs': '2xs', 'lg': 'lg', 'md': 'md', 'sm': 'sm', 'xl': 'xl', 'xs': 'xs' }),
      state: figma.enum('state', { 'default': 'default', 'hover': 'hover' }),
      variant: figma.enum('variant', { 'ghost': 'ghost', 'outline': 'outline', 'plain': 'plain', 'solid': 'solid', 'subtle': 'subtle', 'surface': 'surface' }),
      iconStart: figma.instance('iconStart'),
      iconEnd: figma.instance('iconEnd'),
  },
  example: function Example(props) {
    const { colorPalette = "blue", size = "md", state, variant = "solid", iconStart, iconEnd } = props || {};
    return (
      <Button colorPalette={colorPalette} size={size} state={state} variant={variant}>{iconStart} {iconEnd}</Button>
    );
  },
});