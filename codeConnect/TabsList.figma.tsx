import figma from '@figma/code-connect';
import { TabsList } from 'packages/react/src/components/tabs/tabs';

/**
 * Code Connect mapping for Tabs.List
 */
figma.connect(TabsList, '<FIGMA_TABS_LIST>', {
  props: {
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm' }),
      variant: figma.enum('variant', { 'Enclosed': 'Enclosed', 'Line': 'Line', 'Outline': 'Outline', 'Plain': 'Plain', 'Subtle': 'Subtle' }),
  },
  example: (props) => {
    const { size = "md", variant = "line" } = props || {};
    return (
      <TabsList size={size} variant={variant}></TabsList>
    );
  },
});