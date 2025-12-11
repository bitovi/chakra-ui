import figma from '@figma/code-connect';
import { BreadcrumbRoot, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbCurrentLink, BreadcrumbSeparator, BreadcrumbEllipsis } from 'packages/react/src/components/breadcrumb/breadcrumb';

/**
 * Code Connect mapping for Breadcrumb
 */
figma.connect(BreadcrumbRoot, '<FIGMA_BREADCRUMB>', {
  props: {
      size: figma.enum('size', { 'lg': 'lg', 'md': 'md', 'sm': 'sm' }),
      variant: figma.enum('variant', { 'plain': 'plain', 'underline': 'underline' }),
      iconStart: figma.instance('iconStart'),
      iconEnd: figma.instance('iconEnd'),
      separator: figma.instance('separator'),
  },
  example: (props) => {
    const { size = "md", variant = "plain", iconStart, iconEnd, separator } = props || {};
    return (
      <BreadcrumbRoot size={size} variant={variant} separator={separator}>{iconStart} {iconEnd}</BreadcrumbRoot>
    );
  },
});