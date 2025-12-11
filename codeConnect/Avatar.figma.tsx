import figma from '@figma/code-connect';
import { AvatarRoot } from 'packages/react/src/components/avatar/avatar';

/**
 * Code Connect mapping for Avatar
 */
figma.connect(AvatarRoot, '<FIGMA_AVATAR>', {
  props: {
      Avataritem: figma.enum('Avatar-item', { 'image': 'image', 'initials/icon': 'initials/icon' }),
      colorPalette: figma.enum('colorPalette', { 'blue': 'blue', 'cyan': 'cyan', 'Default': 'Default', 'gray': 'gray', 'green': 'green', 'orange': 'orange', 'pink': 'pink', 'purle': 'purle', 'red': 'red', 'teal': 'teal', 'yellow': 'yellow' }),
      shape: figma.enum('shape', { 'full': 'full', 'rounded': 'rounded', 'square': 'square' }),
      size: figma.enum('size', { '2xl': '2xl', '2xs': '2xs', 'lg': 'lg', 'md': 'md', 'sm': 'sm', 'xl': 'xl', 'xs': 'xs' }),
      variant: figma.enum('variant', { 'outline': 'outline', 'solid': 'solid', 'subtle': 'subtle' }),
  },
  example: (props) => {
    const { Avataritem, colorPalette = "default", shape = "full", size = "md", variant = "subtle" } = props || {};
    return (
      <AvatarRoot Avataritem={Avataritem} colorPalette={colorPalette} shape={shape} size={size} variant={variant}></AvatarRoot>
    );
  },
});