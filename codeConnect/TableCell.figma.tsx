import figma from '@figma/code-connect';
import { TableCell } from 'packages/react/src/components/table/table';

/**
 * Code Connect mapping for Data Cells
 */
figma.connect(TableCell, '<FIGMA_DATA_CELLS>', {
  props: {
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm' }),
      type: figma.enum('type', { 'checkbox': 'checkbox', 'endAlign': 'endAlign', 'startAlign': 'startAlign' }),
      description: figma.instance('description'),
  },
  example: (props) => {
    const { size = "md", type, description } = props || {};
    return (
      <TableCell size={size} type={type} description={description}></TableCell>
    );
  },
});