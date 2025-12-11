import figma from '@figma/code-connect';
import { TooltipRoot, TooltipTrigger, TooltipPositioner, TooltipContent, TooltipArrow } from 'packages/react/src/components/tooltip/tooltip';

/**
 * Code Connect mapping for Tooltip
 */
figma.connect(TooltipRoot, '<FIGMA_TOOLTIP>', {
  props: {
      placement: figma.enum('placement', { 'bottom': 'bottom', 'bottom-end': 'bottom-end', 'bottom-start': 'bottom-start', 'left': 'left', 'left-end': 'left-end', 'left-start': 'left-start', 'right': 'right', 'right-end': 'right-end', 'right-start': 'right-start', 'top': 'top', 'top-end': 'top-end', 'top-start': 'top-start' }),
  },
  example: (props) => {
    const { placement = "bottom" } = props || {};
    return (
      <TooltipRoot placement={placement}></TooltipRoot>
    );
  },
});