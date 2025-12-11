import figma from '@figma/code-connect';
import { TableColumn, TableColumnGroup } from 'packages/react/src/components/table/table';

/**
 * Code Connect mapping for Columns
 */
figma.connect(TableColumn, '<FIGMA_COLUMNS>', {
  props: {
      rows: figma.enum('rows', { '20': '20' }),
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm' }),
      type: figma.enum('type', { 'checkbox': 'checkbox', 'text': 'text' }),
      description: figma.instance('description'),
  },
  example: (props) => {
    const { rows, size = "md", type, description } = props || {};
    return (
      <TableColumn rows={rows} size={size} type={type} description={description}></TableColumn>
    );
  },
});