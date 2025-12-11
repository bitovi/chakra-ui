import figma from '@figma/code-connect';
import { EmptyStateRoot } from 'packages/react/src/components/empty-state/empty-state';

/**
 * Code Connect mapping for EmptyState
 */
figma.connect(EmptyStateRoot, '<FIGMA_EMPTYSTATE>', {
  props: {
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm' }),
      type: figma.enum('type', { 'action': 'action', 'list': 'list' }),
      iconStart: figma.instance('iconStart'),
      iconEnd: figma.instance('iconEnd'),
  },
  example: (props) => {
    const { size = "md", type = "action", iconStart, iconEnd } = props || {};
    return (
      <EmptyStateRoot size={size} type={type}>{iconStart} {iconEnd}</EmptyStateRoot>
    );
  },
});