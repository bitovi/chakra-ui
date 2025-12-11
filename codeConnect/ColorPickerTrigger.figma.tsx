import figma from '@figma/code-connect';
import { ColorPickerTrigger } from 'packages/react/src/components/color-picker/color-picker';

/**
 * Code Connect mapping for ColorPickerTrigger
 */
figma.connect(ColorPickerTrigger, '<FIGMA_COLORPICKERTRIGGER>', {
  props: {
      state: figma.enum('state', { 'default': 'default', 'disabled': 'disabled', 'focus': 'focus' }),
  },
  example: (props) => {
    const { state } = props || {};
    return (
      <ColorPickerTrigger state={state}></ColorPickerTrigger>
    );
  },
});