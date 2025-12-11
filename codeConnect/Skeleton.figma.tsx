import figma from '@figma/code-connect';
import { Skeleton, SkeletonCircle, SkeletonText } from 'packages/react/src/components/skeleton/skeleton';

/**
 * Code Connect mapping for Skeleton
 */
figma.connect(Skeleton, '<FIGMA_SKELETON>', {
  props: {
      part: figma.enum('part', { 'circle': 'circle', 'skeleton': 'skeleton', 'text': 'text' }),
      variants: figma.enum('variants', { 'pulse': 'pulse', 'shine': 'shine' }),
  },
  example: (props) => {
    const { part, variants } = props || {};
    return (
      <Skeleton part={part} variants={variants}></Skeleton>
    );
  },
});