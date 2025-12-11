import figma from '@figma/code-connect';
import { SwitchRoot } from 'packages/react/src/components/switch/switch';

/**
 * Code Connect mapping for SwitchBase
 */
figma.connect(SwitchRoot, '<FIGMA_SWITCHBASE>', {
  props: {
      Size: figma.enum('Size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm', 'xs': 'xs' }),
  },
  example: (props) => {
    const { Size } = props || {};
    return (
      <SwitchRoot Size={Size}></SwitchRoot>
    );
  },
});