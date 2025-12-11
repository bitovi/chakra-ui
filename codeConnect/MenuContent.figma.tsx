import figma from '@figma/code-connect';
import { MenuContent } from 'packages/react/src/components/menu/menu';

/**
 * Code Connect mapping for MenuContent
 */
figma.connect(MenuContent, '<FIGMA_MENUCONTENT>', {
  props: {
      size: figma.enum('size', { 'md': 'md', 'sm': 'sm' }),
      type: figma.enum('type', { 'default': 'default', 'mixedLayout': 'mixedLayout' }),
  },
  example: (props) => {
    const { size = "md", type = "default" } = props || {};
    return (
      <MenuContent size={size} type={type}></MenuContent>
    );
  },
});