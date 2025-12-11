import figma from '@figma/code-connect';
import { StatusRoot, StatusIndicator } from 'packages/react/src/components/status/status';

/**
 * Code Connect mapping for Status
 */
figma.connect(StatusRoot, '<FIGMA_STATUS>', {
  props: {
      colorPalette: figma.enum('colorPalette', { 'blue': 'blue', 'cyan': 'cyan', 'green': 'green', 'orange': 'orange', 'pink': 'pink', 'purple': 'purple', 'red': 'red', 'teal': 'teal', 'yellow': 'yellow' }),
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm' }),
  },
  example: (props) => {
    const { colorPalette = "blue", size = "md" } = props || {};
    return (
      <StatusRoot colorPalette={colorPalette} size={size}></StatusRoot>
    );
  },
});