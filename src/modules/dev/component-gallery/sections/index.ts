import AccordionSection from './AccordionSection';
import BookBarSection from './BookBarSection';
import ChipsSection from './ChipsSection';
import DetailNavSection from './DetailNavSection';
import ExperienceListSection from './ExperienceListSection';
import FactsSection from './FactsSection';
import HeadSection from './HeadSection';
import HeroSection from './HeroSection';
import SearchSection from './SearchSection';
import SectionHeaderSection from './SectionHeaderSection';
import TabbarSection from './TabbarSection';
import TagSection from './TagSection';
import type { ComponentType } from 'react';

/** Gallery sections of the shared components, keyed by `?section=<Name>`. Keep alphabetical. */
const componentSections: Record<string, ComponentType> = {
  Accordion: AccordionSection,
  BookBar: BookBarSection,
  Chips: ChipsSection,
  DetailNav: DetailNavSection,
  ExperienceList: ExperienceListSection,
  Facts: FactsSection,
  Head: HeadSection,
  Hero: HeroSection,
  Search: SearchSection,
  SectionHeader: SectionHeaderSection,
  Tabbar: TabbarSection,
  Tag: TagSection
};

export default componentSections;
