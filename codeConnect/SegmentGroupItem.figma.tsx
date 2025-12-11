import figma from '@figma/code-connect';
import { SegmentGroupItem } from 'packages/react/src/components/segment-group/segment-group';

/**
 * Code Connect mapping for SegmentedGroup.Control
 */
figma.connect(SegmentGroupItem, '<FIGMA_SEGMENTEDGROUP_CONTROL>', {
  props: {
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm', 'xs': 'xs' }),
  },
  example: (props) => {
    const { size = "md" } = props || {};
    return (
      <SegmentGroupItem size={size}></SegmentGroupItem>
    );
  },
});