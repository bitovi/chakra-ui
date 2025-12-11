import figma from '@figma/code-connect';
import { TableRoot } from 'packages/react/src/components/table/table';

/**
 * Code Connect mapping for Table
 */
figma.connect(TableRoot, '<FIGMA_TABLE>', {
  props: {
      variant: figma.enum('variant', { 'outline': 'outline', 'subtle': 'subtle' }),
      description: figma.instance('description'),
  },
  example: (props) => {
    const { variant = "outline", description } = props || {};
    return (
      <TableRoot variant={variant} description={description}></TableRoot>
    );
  },
});