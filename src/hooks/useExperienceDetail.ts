import { useState } from 'react';
import { DEFAULT_EXPERIENCE_ID, EXPERIENCES, INITIAL_SAVED_IDS, Strings } from '../constants';
import type { AccordionItem, FactItem } from '../components';

/**
 * Shared logic of the experience detail routes (NatureModal, FoodModal): finds the experience,
 * keeps the save toggle and derives the texts of the rating line, facts, price and accordion rows.
 * @param {string} [id] - Experience id; an unknown or missing id falls back to the mockup's default.
 * @returns {object} The experience, derived texts and the saved flag with its toggle.
 */
const useExperienceDetail = (id?: string) => {
  const experience =
    EXPERIENCES.find((item) => item.id === id) ??
    EXPERIENCES.find((item) => item.id === DEFAULT_EXPERIENCE_ID) ??
    EXPERIENCES[0];
  const [isSaved, setIsSaved] = useState(INITIAL_SAVED_IDS.includes(experience.id));

  const city = experience.place.split(',')[0];
  const facts: FactItem[] = [
    {
      label: Strings.ExperienceDetail.durationLabel,
      value: `${experience.hours} ${Strings.ExperienceDetail.hours}`
    },
    { label: Strings.ExperienceDetail.groupSizeLabel, value: Strings.ExperienceDetail.groupSize }
  ];
  const accordionItems: AccordionItem[] = [
    {
      id: 'whatSIncluded',
      title: Strings.ExperienceDetail.includedTitle,
      body: Strings.ExperienceDetail.includedBody
    },
    {
      id: 'meetingPoint',
      title: Strings.ExperienceDetail.meetingTitle,
      body: `${Strings.ExperienceDetail.meetingBodyPrefix}${city}${Strings.ExperienceDetail.meetingBodySuffix}`
    },
    {
      id: 'cancellationPolicy',
      title: Strings.ExperienceDetail.cancellationTitle,
      body: experience.isRefundable
        ? Strings.ExperienceDetail.cancellationFree
        : Strings.ExperienceDetail.cancellationNone
    }
  ];

  return {
    experience,
    facts,
    accordionItems,
    isSaved,
    priceText: `$${experience.price}`,
    ratingText: `${experience.rating} · ${experience.place}`,
    onSavePress: () => setIsSaved((saved) => !saved)
  };
};

export default useExperienceDetail;
