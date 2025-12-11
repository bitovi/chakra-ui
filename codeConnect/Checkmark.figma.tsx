import figma from '@figma/code-connect';
import { Checkmark } from 'packages/react/src/components/checkmark/checkmark';

/**
 * Code Connect mapping for Checkmark
 */
figma.connect(Checkmark, '<FIGMA_CHECKMARK>', {
  props: {
      colorPalette: figma.enum('colorPalette', { 'blue': 'blue', 'cyan': 'cyan', 'gray': 'gray', 'green': 'green', 'orange': 'orange', 'pink': 'pink', 'purple': 'purple', 'red': 'red', 'teal': 'teal', 'yellow': 'yellow' }),
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm', 'xs': 'xs' }),
      variant: figma.enum('variant', { 'inverted': 'inverted', 'outline': 'outline', 'plain': 'plain', 'solid': 'solid', 'subtle': 'subtle' }),
  },
  example: (props) => {
    const { colorPalette = "blue", size = "md", variant = "solid" } = props || {};
    return (
      <Checkmark colorPalette={colorPalette} size={size} variant={variant}></Checkmark>
    );
  },
});