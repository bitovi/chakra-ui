import figma from '@figma/code-connect';
import { CardRoot } from 'packages/react/src/components/card/card';

/**
 * Code Connect mapping for Card
 */
figma.connect(CardRoot, '<FIGMA_CARD>', {
  props: {
      orientation: figma.enum('orientation', { 'horizontal': 'horizontal', 'vertical': 'vertical' }),
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm' }),
      variant: figma.enum('variant', { 'elevated': 'elevated', 'outline': 'outline', 'subtle': 'subtle' }),
      iconStart: figma.instance('iconStart'),
      iconEnd: figma.instance('iconEnd'),
  },
  example: (props) => {
    const { orientation, size = "md", variant = "outline", iconStart, iconEnd } = props || {};
    return (
      <CardRoot orientation={orientation} size={size} variant={variant}>{iconStart} {iconEnd}</CardRoot>
    );
  },
});