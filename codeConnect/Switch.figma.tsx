import figma from '@figma/code-connect';
import { SwitchRoot } from 'packages/react/src/components/switch/switch';

/**
 * Code Connect mapping for Switch
 */
figma.connect(SwitchRoot, '<FIGMA_SWITCH>', {
  props: {
      colorPalette: figma.enum('colorPalette', { 'blue': 'blue', 'cyan': 'cyan', 'gray': 'gray', 'green': 'green', 'orange': 'orange', 'pink': 'pink', 'purple': 'purple', 'red': 'red', 'teal': 'teal', 'yellow': 'yellow' }),
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm', 'xs': 'xs' }),
      variant: figma.enum('variant', { 'raised': 'raised', 'solid': 'solid' }),
  },
  example: (props) => {
    const { colorPalette = "blue", size = "md", variant = "solid" } = props || {};
    return (
      <SwitchRoot colorPalette={colorPalette} size={size} variant={variant}></SwitchRoot>
    );
  },
});