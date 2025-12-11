import figma from '@figma/code-connect';
import { HoverCardTrigger } from 'packages/react/src/components/hover-card/hover-card';

/**
 * Code Connect mapping for HoverCardTrigger
 */
figma.connect(HoverCardTrigger, '<FIGMA_HOVERCARDTRIGGER>', {
  props: {
      state: figma.enum('state', { 'default': 'default', 'hover': 'hover' }),
  },
  example: (props) => {
    const { state } = props || {};
    return (
      <HoverCardTrigger state={state}></HoverCardTrigger>
    );
  },
});