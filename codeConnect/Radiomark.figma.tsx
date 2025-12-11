import figma from '@figma/code-connect';
import { Radiomark } from 'packages/react/src/components/radiomark/radiomark';

/**
 * Code Connect mapping for RadioMark
 */
figma.connect(Radiomark, '<FIGMA_RADIOMARK>', {
  props: {
      colorPalette: figma.enum('colorPalette', { 'blue': 'blue', 'cyan': 'cyan', 'gray': 'gray', 'green': 'green', 'orange': 'orange', 'pink': 'pink', 'purple': 'purple', 'red': 'red', 'teal': 'teal', 'yellow': 'yellow' }),
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm', 'xs': 'xs' }),
      variant: figma.enum('variant', { 'inverted': 'inverted', 'outline': 'outline', 'solid': 'solid', 'subtle': 'subtle' }),
  },
  example: (props) => {
    const { colorPalette = "blue", size = "md", variant = "solid" } = props || {};
    return (
      <Radiomark colorPalette={colorPalette} size={size} variant={variant}></Radiomark>
    );
  },
});