import figma from '@figma/code-connect';
import { ToastRoot, ToastTitle, ToastDescription, ToastActionTrigger, ToastCloseTrigger, ToastIndicator } from 'packages/react/src/components/toast/toast';

/**
 * Code Connect mapping for Toast
 */
figma.connect(ToastRoot, '<FIGMA_TOAST>', {
  props: {
      state: figma.enum('state', { 'default': 'default', 'error': 'error', 'success': 'success', 'warning': 'warning' }),
      iconStart: figma.instance('iconStart'),
      iconEnd: figma.instance('iconEnd'),
  },
  example: (props) => {
    const { state, iconStart, iconEnd } = props || {};
    return (
      <ToastRoot state={state}>{iconStart} {iconEnd}</ToastRoot>
    );
  },
});