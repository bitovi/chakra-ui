import figma from '@figma/code-connect';
import { IconButton } from 'packages/react/src/components/button/icon-button';

/**
 * Code Connect mapping for IconButton
 */
figma.connect(IconButton, '<FIGMA_ICONBUTTON>', {
  props: {
      colorPalette: figma.enum('colorPalette', { 'blue': 'blue', 'cyan': 'cyan', 'gray': 'gray', 'green': 'green', 'orange': 'orange', 'pink': 'pink', 'purple': 'purple', 'red': 'red', 'teal': 'teal', 'yellow': 'yellow' }),
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm', 'xs': 'xs' }),
      state: figma.enum('state', { 'default': 'default', 'hover': 'hover' }),
      variant: figma.enum('variant', { 'ghost': 'ghost', 'outline': 'outline', 'solid': 'solid', 'subtle': 'subtle', 'surface': 'surface' }),
      iconStart: figma.instance('iconStart'),
  },
  example: (props) => {
    const { colorPalette = "blue", size = "md", state, variant = "solid", iconStart } = props || {};
    return (
      <IconButton colorPalette={colorPalette} size={size} state={state} variant={variant}>{iconStart}</IconButton>
    );
  },
});