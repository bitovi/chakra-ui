import figma from '@figma/code-connect';
import { TimelineRoot } from 'packages/react/src/components/timeline/timeline';

/**
 * Code Connect mapping for Timeline
 */
figma.connect(TimelineRoot, '<FIGMA_TIMELINE>', {
  props: {
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm', 'xl': 'xl' }),
      variant: figma.enum('variant', { 'outline': 'outline', 'solid': 'solid', 'subtle': 'subtle' }),
      iconStart: figma.instance('iconStart'),
      iconEnd: figma.instance('iconEnd'),
  },
  example: (props) => {
    const { size = "md", variant = "solid", iconStart, iconEnd } = props || {};
    return (
      <TimelineRoot size={size} variant={variant}>{iconStart} {iconEnd}</TimelineRoot>
    );
  },
});