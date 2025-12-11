import figma from '@figma/code-connect';
import { Badge } from 'packages/react/src/components/badge/badge';

/**
 * Code Connect mapping for Badge
 */
figma.connect(Badge, '<FIGMA_BADGE>', {
  props: {
      color: figma.enum('color', { 'default': 'default', 'new': 'new', 'removed': 'removed', 'success': 'success' }),
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm', 'xs': 'xs' }),
      variant: figma.enum('variant', { 'outline': 'outline', 'plain': 'plain', 'solid': 'solid', 'subtle': 'subtle', 'surface': 'surface' }),
  },
  example: (props) => {
    const { color = "default", size = "sm", variant = "subtle" } = props || {};
    return (
      <Badge color={color} size={size} variant={variant}></Badge>
    );
  },
});