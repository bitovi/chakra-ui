import figma from '@figma/code-connect';
import { StepsIndicator } from 'packages/react/src/components/steps/steps';

/**
 * Code Connect mapping for Steps.Indicator
 */
figma.connect(StepsIndicator, '<FIGMA_STEPS_INDICATOR>', {
  props: {
      colorPallete: figma.enum('colorPallete', { 'blue': 'blue', 'cyan': 'cyan', 'gray': 'gray', 'green': 'green', 'pink': 'pink', 'purple': 'purple', 'red': 'red', 'teal': 'teal', 'yellow': 'yellow' }),
      Size: figma.enum('Size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm', 'xs': 'xs' }),
      State: figma.enum('State', { 'complete': 'complete', 'current': 'current', 'incomplete': 'incomplete' }),
      Variant: figma.enum('Variant', { 'Solid': 'Solid', 'Subtle': 'Subtle' }),
  },
  example: (props) => {
    const { colorPallete, Size, State, Variant } = props || {};
    return (
      <StepsIndicator colorPallete={colorPallete} Size={Size} State={State} Variant={Variant}></StepsIndicator>
    );
  },
});