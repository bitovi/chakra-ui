import figma from '@figma/code-connect';
import { TableColumnHeader } from 'packages/react/src/components/table/table';

/**
 * Code Connect mapping for Header Cells
 */
figma.connect(TableColumnHeader, '<FIGMA_HEADER_CELLS>', {
  props: {
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm' }),
      type: figma.enum('type', { 'checkbox': 'checkbox', 'endAlign': 'endAlign', 'startAlign': 'startAlign' }),
  },
  example: (props) => {
    const { size = "md", type = "startAlign" } = props || {};
    return (
      <TableColumnHeader size={size} type={type}></TableColumnHeader>
    );
  },
});