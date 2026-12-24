import { CRAFT_MAKING_GUIDES } from './craft_making.js';
import { MENTAL_FOCUS_GUIDES } from './mental_focus.js';
import { PHYSICAL_MOVEMENT_GUIDES } from './physical_movement.js';
import { DIGITAL_CREATIVE_GUIDES } from './digital_creative.js';
import { COLLECTING_CURATION_GUIDES } from './collecting_curation.js';

export const HOBBY_GUIDES = {
  ...CRAFT_MAKING_GUIDES,
  ...MENTAL_FOCUS_GUIDES,
  ...PHYSICAL_MOVEMENT_GUIDES,
  ...DIGITAL_CREATIVE_GUIDES,
  ...COLLECTING_CURATION_GUIDES
};
