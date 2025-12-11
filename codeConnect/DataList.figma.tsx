import figma from '@figma/code-connect';
import { DataListRoot } from 'packages/react/src/components/data-list/data-list';

/**
 * Code Connect mapping for DataList
 */
figma.connect(DataListRoot, '<FIGMA_DATALIST>', {
  props: {
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm' }),
  },
  example: (props) => {
    const { size = "md" } = props || {};
    return (
      <DataListRoot size={size}></DataListRoot>
    );
  },
});