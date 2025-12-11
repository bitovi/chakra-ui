import figma from '@figma/code-connect';
import { SegmentGroupIndicator } from 'packages/react/src/components/segment-group/segment-group';

/**
 * Code Connect mapping for SegmentGroup.Indicator
 */
figma.connect(SegmentGroupIndicator, '<FIGMA_SEGMENTGROUP_INDICATOR>', {
  props: {
      isActive: figma.boolean('.isActive?'),
      isDisabled: figma.boolean('.isDisabled?'),
  },
  example: (props) => {
    const { isActive = false, isDisabled = false } = props || {};
    return (
      <SegmentGroupIndicator isActive={isActive} isDisabled={isDisabled}></SegmentGroupIndicator>
    );
  },
});