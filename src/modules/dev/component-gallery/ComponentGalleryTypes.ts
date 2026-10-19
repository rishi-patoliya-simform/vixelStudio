export type GallerySection = 'Text' | 'Icons' | 'States' | 'Skeleton' | 'Pressable' | (string & {});

export interface ComponentGalleryHookReturnType {
  /** Sections to render (all, or the one named by ?section=). */
  sections: GallerySection[];
}
