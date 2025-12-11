import figma from '@figma/code-connect';
import { SelectRoot, SelectTrigger, SelectContent, SelectItem, SelectItemText, SelectItemGroup, SelectItemGroupLabel, SelectControl, SelectLabel, SelectValueText, SelectClearTrigger, SelectPositioner, SelectItemIndicator, SelectIndicator, SelectIndicatorGroup } from 'packages/react/src/components/select/select';

/**
 * Code Connect mapping for Select
 */
figma.connect(SelectRoot, '<FIGMA_SELECT>', {
  props: {
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm', 'xs': 'xs' }),
      state: figma.enum('state', { 'default': 'default', 'disabled': 'disabled' }),
      variant: figma.enum('variant', { 'outline': 'outline', 'subtle': 'subtle' }),
      placeholder: figma.instance('placeholder'),
  },
  example: (props) => {
    const { size = "md", state, variant = "outline", placeholder } = props || {};
    return (
      <SelectRoot size={size} state={state} variant={variant} placeholder={placeholder}></SelectRoot>
    );
  },
});