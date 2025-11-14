import { atom } from 'recoil';

export const sitesAtom = atom({
  key: 'sites',
  default: [],
});

export const selectedSiteAtom = atom({
  key: 'selectedSite',
  default: null,
});
