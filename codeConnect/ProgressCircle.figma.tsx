import figma from '@figma/code-connect';
import { ProgressCircleRoot } from 'packages/react/src/components/progress-circle/progress-circle';

/**
 * Code Connect mapping for ProgressCircle
 */
figma.connect(ProgressCircleRoot, '<FIGMA_PROGRESSCIRCLE>', {
  props: {
      colorPalette: figma.enum('colorPalette', { 'blue': 'blue', 'cyan': 'cyan', 'gray': 'gray', 'green': 'green', 'orange': 'orange', 'pink': 'pink', 'purple': 'purple', 'red': 'red', 'teal': 'teal', 'yellow': 'yellow' }),
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm', 'xl': 'xl', 'xs': 'xs' }),
  },
  example: (props) => {
    const { colorPalette = "blue", size = "md" } = props || {};
    return (
      <ProgressCircleRoot colorPalette={colorPalette} size={size}></ProgressCircleRoot>
    );
  },
});