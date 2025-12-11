import figma from '@figma/code-connect';
import { Spinner } from 'packages/react/src/components/spinner/spinner';

/**
 * Code Connect mapping for Spinner
 */
figma.connect(Spinner, '<FIGMA_SPINNER>', {
  props: {
      colorPalette: figma.enum('colorPalette', { 'blue': 'blue', 'cyan': 'cyan', 'gray': 'gray', 'green': 'green', 'orange': 'orange', 'pink': 'pink', 'purple': 'purple', 'red': 'red', 'teal': 'teal', 'yellow': 'yellow' }),
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm', 'xl': 'xl', 'xs': 'xs' }),
  },
  example: (props) => {
    const { colorPalette = "blue", size = "md" } = props || {};
    return (
      <Spinner colorPalette={colorPalette} size={size}></Spinner>
    );
  },
});