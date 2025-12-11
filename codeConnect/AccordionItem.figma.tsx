import figma from '@figma/code-connect';
import { AccordionItem } from 'packages/react/src/components/accordion/accordion';

/**
 * Code Connect mapping for AccordionItem
 */
figma.connect(AccordionItem, '<FIGMA_ACCORDIONITEM>', {
  props: {
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm' }),
      state: figma.enum('state', { 'closed': 'closed', 'open': 'open' }),
      variant: figma.enum('variant', { 'enclosed': 'enclosed', 'outline': 'outline', 'Plain': 'Plain', 'subtle': 'subtle' }),
  },
  example: (props) => {
    const { size = "md", state, variant = "outline" } = props || {};
    return (
      <AccordionItem size={size} state={state} variant={variant}></AccordionItem>
    );
  },
});