import figma from '@figma/code-connect';
import { TabsTrigger } from 'packages/react/src/components/tabs/tabs';

/**
 * Code Connect mapping for Tabs.Trigger
 */
figma.connect(TabsTrigger, '<FIGMA_TABS_TRIGGER>', {
  props: {
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm' }),
      variants: figma.enum('variants', { 'enclosed': 'enclosed', 'line': 'line', 'outline': 'outline', 'plain': 'plain', 'subtle': 'subtle' }),
  },
  example: (props) => {
    const { size = "md", variants } = props || {};
    return (
      <TabsTrigger size={size} variants={variants}></TabsTrigger>
    );
  },
});