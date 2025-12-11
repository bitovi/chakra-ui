import figma from '@figma/code-connect';
import { AccordionRoot, AccordionItem, AccordionItemTrigger, AccordionItemContent, AccordionItemBody, AccordionItemIndicator } from 'packages/react/src/components/accordion/accordion';

/**
 * Code Connect mapping for Accordion
 */
figma.connect(AccordionRoot, '<FIGMA_ACCORDION>', {
  props: {
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm' }),
      variant: figma.enum('variant', { 'enclosed': 'enclosed', 'outline': 'outline', 'plain': 'plain', 'subtle': 'subtle' }),
  },
  example: (props) => {
    const { size = "md", variant = "outline" } = props || {};
    return (
      <AccordionRoot size={size} variant={variant}></AccordionRoot>
    );
  },
});