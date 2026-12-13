import { useSyncExternalStore } from 'react';

import { getInkSnapshot, subscribeInkBook } from './inkBookStore';
import { clothMixLabel, mixClothRgb } from './mixClothRgb';
import { MADDER_DYE, WOAD_DYE } from './inkTypes';
import type { InkRecipe } from './inkTypes';

export function useInkBook(): {
  ready: boolean;
  madderScoops: number;
  woadScoops: number;
  madderName: typeof MADDER_DYE;
  woadName: typeof WOAD_DYE;
  recipes: readonly InkRecipe[];
  clothHex: string;
  mixLabel: string;
} {
  const snapshot = useSyncExternalStore(subscribeInkBook, getInkSnapshot, getInkSnapshot);
  const mix = mixClothRgb(snapshot.book.page.madderScoops, snapshot.book.page.woadScoops);
  const mixLabel = clothMixLabel(mix);

  return {
    ready: snapshot.ready,
    madderScoops: snapshot.book.page.madderScoops,
    woadScoops: snapshot.book.page.woadScoops,
    madderName: MADDER_DYE,
    woadName: WOAD_DYE,
    recipes: snapshot.book.recipes,
    clothHex: mix.hex,
    mixLabel,
  };
}
