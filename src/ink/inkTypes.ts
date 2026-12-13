export const MADDER_DYE = 'Madder' as const;
export const WOAD_DYE = 'Woad' as const;

export type NamedDye = typeof MADDER_DYE | typeof WOAD_DYE;

export type InkPage = {
  madderScoops: number;
  woadScoops: number;
};

export type InkRecipe = {
  id: string;
  madderScoops: number;
  woadScoops: number;
  keptAt: string;
};

export type InkBook = {
  page: InkPage;
  recipes: InkRecipe[];
};
