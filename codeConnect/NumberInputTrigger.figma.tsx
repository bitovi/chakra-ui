import figma from '@figma/code-connect';
import { NumberInputIncrementTrigger, NumberInputDecrementTrigger } from 'packages/react/src/components/number-input/number-input';

/**
 * Code Connect mapping for NumberInputTrigger
 */
figma.connect(NumberInputIncrementTrigger, '<FIGMA_NUMBERINPUTTRIGGER>', {
  props: {
      State: figma.enum('State', { 'Active': 'Active', 'Default': 'Default', 'Hover': 'Hover' }),
      Type: figma.enum('Type', { 'decrementTrigger': 'decrementTrigger', 'incrementTrigger': 'incrementTrigger' }),
  },
  example: (props) => {
    const { State, Type } = props || {};
    return (
      <NumberInputIncrementTrigger State={State} Type={Type}></NumberInputIncrementTrigger>
    );
  },
});