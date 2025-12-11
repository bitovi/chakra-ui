import figma from '@figma/code-connect';
import { HoverCardRoot, HoverCardTrigger, HoverCardPositioner, HoverCardContent, HoverCardArrow } from 'packages/react/src/components/hover-card/hover-card';

/**
 * Code Connect mapping for HoverCard
 */
figma.connect(HoverCardRoot, '<FIGMA_HOVERCARD>', {
  props: {
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm', 'xs': 'xs' }),
  },
  example: (props) => {
    const { size = "md" } = props || {};
    return (
      <HoverCardRoot size={size}></HoverCardRoot>
    );
  },
});