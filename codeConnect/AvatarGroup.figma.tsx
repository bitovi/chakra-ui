import figma from '@figma/code-connect';
import { AvatarGroup } from 'packages/react/src/components/avatar/avatar';

/**
 * Code Connect mapping for AvatarGroup
 */
figma.connect(AvatarGroup, '<FIGMA_AVATARGROUP>', {
  props: {
      number: figma.enum('number', { '8': '8', '12': '12' }),
      stacking: figma.enum('stacking', { 'firstOnTop': 'firstOnTop', 'lastOnTop': 'lastOnTop', 'space': 'space' }),
  },
  example: (props) => {
    const { number = "12", stacking = "firstOnTop" } = props || {};
    return (
      <AvatarGroup number={number} stacking={stacking}></AvatarGroup>
    );
  },
});