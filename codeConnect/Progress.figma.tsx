import figma from '@figma/code-connect';
import { ProgressRoot } from 'packages/react/src/components/progress/progress';

/**
 * Code Connect mapping for Progress
 */
figma.connect(ProgressRoot, '<FIGMA_PROGRESS>', {
  props: {
      colorPalette: figma.enum('colorPalette', { 'blue': 'blue', 'cyan': 'cyan', 'gray': 'gray', 'green': 'green', 'pink': 'pink', 'purple': 'purple', 'red': 'red', 'teal': 'teal', 'yellow': 'yellow' }),
      shape: figma.enum('shape', { 'full': 'full', 'rounded': 'rounded', 'square': 'square' }),
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm', 'xl': 'xl', 'xs': 'xs' }),
      variant: figma.enum('variant', { 'outline': 'outline', 'subtle': 'subtle' }),
  },
  example: (props) => {
    const { colorPalette = "blue", shape = "rounded", size = "md", variant = "outline" } = props || {};
    return (
      <ProgressRoot colorPalette={colorPalette} shape={shape} size={size} variant={variant}></ProgressRoot>
    );
  },
});