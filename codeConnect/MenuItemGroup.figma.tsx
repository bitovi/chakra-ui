import figma from '@figma/code-connect';
import { MenuItemGroup } from 'packages/react/src/components/menu/menu';

/**
 * Code Connect mapping for MenuItemGroup
 */
figma.connect(MenuItemGroup, '<FIGMA_MENUITEMGROUP>', {
  props: {
      orientation: figma.enum('orientation', { 'horizontal': 'horizontal', 'vertical': 'vertical' }),
      size: figma.enum('size', { 'md': 'md', 'sm': 'sm' }),
      state: figma.enum('state', { 'default': 'default', 'disabled': 'disabled', 'highlighted': 'highlighted' }),
      variant: figma.enum('variant', { 'default': 'default', 'solid': 'solid', 'subtle': 'subtle' }),
  },
  example: (props) => {
    const { orientation, size = "md", state, variant = "subtle" } = props || {};
    return (
      <MenuItemGroup orientation={orientation} size={size} state={state} variant={variant}></MenuItemGroup>
    );
  },
});