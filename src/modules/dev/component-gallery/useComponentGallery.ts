import { useLocalSearchParams } from 'expo-router';
import componentSections from './sections';
import type { ComponentGalleryHookReturnType, GallerySection } from './ComponentGalleryTypes';

const ALL_SECTIONS: GallerySection[] = [
  'Text',
  'Icons',
  'States',
  'Skeleton',
  'Pressable',
  ...Object.keys(componentSections)
];

/**
 * Reads the `section` query param and decides which gallery sections show.
 * @returns {ComponentGalleryHookReturnType} The sections to render.
 */
const useComponentGallery = (): ComponentGalleryHookReturnType => {
  const { section } = useLocalSearchParams<{ section?: string }>();
  const sections = ALL_SECTIONS.filter((item) => !section || item === section);
  return { sections: sections.length > 0 ? sections : ALL_SECTIONS };
};

export default useComponentGallery;
