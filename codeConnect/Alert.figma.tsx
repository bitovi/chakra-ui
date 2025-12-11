import figma from '@figma/code-connect';
import { AlertRoot } from 'packages/react/src/components/alert/alert';

/**
 * Code Connect mapping for Alert
 */
figma.connect(AlertRoot, '<FIGMA_ALERT>', {
  props: {
      size: figma.enum('size', { 'Default': 'Default', 'lg': 'lg', 'md': 'md' }),
      status: figma.enum('status', { 'error': 'error', 'info': 'info', 'neutral': 'neutral', 'success': 'success', 'warning': 'warning' }),
      variant: figma.enum('variant', { 'outline': 'outline', 'solid': 'solid', 'subtle': 'subtle', 'surface': 'surface' }),
      indicatorwarning: figma.instance('indicator/warning'),
      description: figma.instance('description'),
      indicatorcustom: figma.instance('indicator/custom'),
      indicatorinfo: figma.instance('indicator/info'),
      indicatorsuccess: figma.instance('indicator/success'),
  },
  example: (props) => {
    const { size = "md", status = "info", variant = "subtle", indicatorwarning, description, indicatorcustom, indicatorinfo, indicatorsuccess } = props || {};
    return (
      <AlertRoot size={size} status={status} variant={variant} indicatorwarning={indicatorwarning} description={description} indicatorcustom={indicatorcustom} indicatorinfo={indicatorinfo} indicatorsuccess={indicatorsuccess}></AlertRoot>
    );
  },
});