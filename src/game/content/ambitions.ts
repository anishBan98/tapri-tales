export interface AmbitionCard { id: string; title: string; focus: string; description: string; compatibleCampaigns: string[] }
export const ambitions: AmbitionCard[] = [
  { id: 'neighbourhood-favourite', title: 'The Neighbourhood Favourite', focus: 'Loyalty · Reputation', description: 'Become the place people choose because it feels like theirs.', compatibleCampaigns: ['sunday-final','chhotu-challenge','baarish-bawaal'] },
  { id: 'paisa-hi-paisa', title: 'Paisa Hi Paisa', focus: 'Wealth', description: 'Build a healthy cash position without losing sight of the people around you.', compatibleCampaigns: ['shaadi-season','chhotu-challenge','gudiya-dream'] },
  { id: 'master-chaiwala', title: 'The Master Chaiwala', focus: 'Quality · Operations', description: 'Make every cup and every order a reason to come back.', compatibleCampaigns: ['shaadi-season','chhotu-challenge','baarish-bawaal'] },
  { id: 'expansionist', title: 'The Expansionist', focus: 'Growth', description: 'Spot opportunities and grow without stretching the tapri beyond its means.', compatibleCampaigns: ['sunday-final','shaadi-season','gudiya-dream'] },
  { id: 'people-champion', title: 'The People’s Champion', focus: 'Community · Relationships', description: 'Use the tapri to bring people together and make the neighbourhood stronger.', compatibleCampaigns: ['bazaar-changing','sunday-final','baarish-bawaal'] },
  { id: 'comeback', title: 'The Comeback', focus: 'Recovery · Resilience', description: 'Turn a difficult situation into a stronger beginning.', compatibleCampaigns: ['baarish-bawaal','chhotu-challenge','bazaar-changing'] },
  { id: 'social-adda', title: 'The Social Adda', focus: 'Community · Loyalty', description: 'Make Lakshmi the place where stories, news and friendships meet.', compatibleCampaigns: ['bazaar-changing','sunday-final','gudiya-dream'] },
];
