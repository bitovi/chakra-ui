import figma from '@figma/code-connect';
import { SliderMarkerGroup } from 'packages/react/src/components/slider/slider';

/**
 * Code Connect mapping for Slider.MarkerGroup
 */
figma.connect(SliderMarkerGroup, '<FIGMA_SLIDER_MARKERGROUP>', {
  props: {
      Size: figma.enum('Size', { '1': '1' }),
      Steps: figma.enum('Steps', { '3': '3', '4': '4', '5': '5' }),
  },
  example: (props) => {
    const { Size, Steps } = props || {};
    return (
      <SliderMarkerGroup Size={Size} Steps={Steps}></SliderMarkerGroup>
    );
  },
});