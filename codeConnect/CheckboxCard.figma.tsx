import figma from '@figma/code-connect';
import { CheckboxCardRoot, CheckboxCardRootProvider, CheckboxCardControl, CheckboxCardLabel, CheckboxCardContent, CheckboxCardIndicator, CheckboxCardDescription, CheckboxCardAddon } from 'packages/react/src/components/checkbox-card/checkbox-card';

/**
 * Code Connect mapping for CheckboxCard
 */
figma.connect(CheckboxCardRoot, '<FIGMA_CHECKBOXCARD>', {
  props: {
      isChecked: figma.enum('isChecked?', { 'no': 'no', 'Yes': 'Yes' }),
      isDisabled: figma.enum('isDisabled?', { 'no': 'no', 'yes': 'yes' }),
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm' }),
      type: figma.enum('type', { '+customIcon': '+customIcon', '+footer': '+footer' }),
      variant: figma.enum('variant', { 'outline': 'outline', 'solid': 'solid', 'subtle': 'subtle', 'surface': 'surface' }),
      description: figma.instance('description'),
  },
  example: (props) => {
    const { isChecked, isDisabled, size = "md", type, variant = "outline", description } = props || {};
    return (
      <CheckboxCardRoot isChecked={isChecked} isDisabled={isDisabled} size={size} type={type} variant={variant} description={description}></CheckboxCardRoot>
    );
  },
});