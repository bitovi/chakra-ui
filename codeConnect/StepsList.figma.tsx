import figma from '@figma/code-connect';
import { StepsList } from 'packages/react/src/components/steps/steps';

/**
 * Code Connect mapping for Steps.List
 */
figma.connect(StepsList, '<FIGMA_STEPS_LIST>', {
  props: {
      orientation: figma.enum('orientation', { 'Horizontal': 'Horizontal', 'Vertical': 'Vertical' }),
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm', 'xs': 'xs' }),
      iconStart: figma.instance('iconStart'),
      iconEnd: figma.instance('iconEnd'),
  },
  example: (props) => {
    const { orientation = "horizontal", size = "md", iconStart, iconEnd } = props || {};
    return (
      <StepsList orientation={orientation} size={size}>{iconStart} {iconEnd}</StepsList>
    );
  },
});