import figma from '@figma/code-connect';
import { Separator } from 'packages/react/src/components/separator/separator';

/**
 * Code Connect mapping for Separator
 */
figma.connect(Separator, '<FIGMA_SEPARATOR>', {
  props: {
      orientation: figma.enum('orientation', { 'Default': 'Default', 'Vertical': 'Vertical' }),
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 's': 's', 'sm': 'sm', 'xs': 'xs' }),
      variants: figma.enum('variants', { 'dashed': 'dashed', 'dotted': 'dotted', 'solid': 'solid' }),
  },
  example: (props) => {
    const { orientation = "horizontal", size = "sm", variants } = props || {};
    return (
      <Separator orientation={orientation} size={size} variants={variants}></Separator>
    );
  },
});