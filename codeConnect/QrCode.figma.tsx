import figma from '@figma/code-connect';
import { QrCodeRoot, QrCodeFrame, QrCodePattern, QrCodeOverlay } from 'packages/react/src/components/qr-code/qr-code';

/**
 * Code Connect mapping for QRCode
 */
figma.connect(QrCodeRoot, '<FIGMA_QRCODE>', {
  props: {
      size: figma.enum('size', { '2xl': '2xl', '2xs': '2xs', 'lg': 'lg', 'md': 'md', 'sm': 'sm', 'xl': 'xl', 'xs': 'xs' }),
  },
  example: (props) => {
    const { size = "md" } = props || {};
    return (
      <QrCodeRoot size={size}></QrCodeRoot>
    );
  },
});