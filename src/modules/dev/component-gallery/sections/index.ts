import ChipsSection from './ChipsSection';
import HeadSection from './HeadSection';
import SearchSection from './SearchSection';
import TabbarSection from './TabbarSection';
import type { ComponentType } from 'react';

/** Gallery sections of the shared components, keyed by `?section=<Name>`. Keep alphabetical. */
const componentSections: Record<string, ComponentType> = {
  Chips: ChipsSection,
  Head: HeadSection,
  Search: SearchSection,
  Tabbar: TabbarSection
};

export default componentSections;
