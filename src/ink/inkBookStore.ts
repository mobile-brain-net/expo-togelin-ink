import AsyncStorage from '@react-native-async-storage/async-storage';

import type { InkBook, InkPage, InkRecipe } from './inkTypes';

const STORAGE_KEY = 'togelin.ink.book.v1';
const SCOOP_MAX = 12;

type InkSnapshot = {
  ready: boolean;
  book: InkBook;
};

type Listener = () => void;

function seedPage(): InkPage {
  return { madderScoops: 4, woadScoops: 3 };
}

function seedBook(): InkBook {
  return { page: seedPage(), recipes: [] };
}

let book: InkBook = seedBook();
let ready = false;
let snapshot: InkSnapshot = { ready, book };
const listeners = new Set<Listener>();
let hydratePromise: Promise<void> | null = null;
let writeChain: Promise<void> = Promise.resolve();

function clampScoop(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.max(0, Math.min(SCOOP_MAX, Math.round(value)));
}

function commit(next: InkBook, isReady: boolean) {
  book = next;
  ready = isReady;
  snapshot = { ready, book };
  listeners.forEach((listener) => listener());
}

function persist() {
  const payload = JSON.stringify(book);
  writeChain = writeChain
    .then(() => AsyncStorage.setItem(STORAGE_KEY, payload))
    .then(() => undefined)
    .catch(() => undefined);
}

function makeRecipeId(): string {
  return `mix-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
}

function normalizeBook(value: unknown): InkBook {
  if (!value || typeof value !== 'object') {
    return seedBook();
  }
  const raw = value as Partial<InkBook>;
  const pageRaw = raw.page && typeof raw.page === 'object' ? raw.page : seedPage();
  const page: InkPage = {
    madderScoops: clampScoop(pageRaw.madderScoops),
    woadScoops: clampScoop(pageRaw.woadScoops),
  };
  const recipes: InkRecipe[] = [];
  if (Array.isArray(raw.recipes)) {
    for (const entry of raw.recipes) {
      if (!entry || typeof entry !== 'object') {
        continue;
      }
      const row = entry as Partial<InkRecipe>;
      if (typeof row.id !== 'string' || typeof row.keptAt !== 'string') {
        continue;
      }
      recipes.push({
        id: row.id,
        madderScoops: clampScoop(row.madderScoops ?? 0),
        woadScoops: clampScoop(row.woadScoops ?? 0),
        keptAt: row.keptAt,
      });
    }
  }
  return { page, recipes };
}

function publish(next: InkBook) {
  commit(next, true);
  persist();
}

export function subscribeInkBook(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getInkSnapshot(): InkSnapshot {
  return snapshot;
}

export function hydrateInkBook(): Promise<void> {
  if (hydratePromise) {
    return hydratePromise;
  }
  hydratePromise = AsyncStorage.getItem(STORAGE_KEY)
    .then((raw) => {
      if (!raw) {
        commit(seedBook(), true);
        return;
      }
      try {
        commit(normalizeBook(JSON.parse(raw) as unknown), true);
      } catch {
        commit(seedBook(), true);
      }
    })
    .catch(() => {
      commit(seedBook(), true);
    })
    .then(() => undefined);
  return hydratePromise;
}

export function nudgeMadderScoops(delta: number) {
  const madderScoops = clampScoop(book.page.madderScoops + delta);
  publish({ ...book, page: { ...book.page, madderScoops } });
}

export function nudgeWoadScoops(delta: number) {
  const woadScoops = clampScoop(book.page.woadScoops + delta);
  publish({ ...book, page: { ...book.page, woadScoops } });
}

export function keepInkRecipe(): InkRecipe {
  const recipe: InkRecipe = {
    id: makeRecipeId(),
    madderScoops: book.page.madderScoops,
    woadScoops: book.page.woadScoops,
    keptAt: new Date().toISOString(),
  };
  publish({ ...book, recipes: [recipe, ...book.recipes].slice(0, 40) });
  return recipe;
}

export function openInkRecipe(id: string): boolean {
  const recipe = book.recipes.find((row) => row.id === id);
  if (!recipe) {
    return false;
  }
  publish({
    ...book,
    page: { madderScoops: recipe.madderScoops, woadScoops: recipe.woadScoops },
  });
  return true;
}

export function resetInkPage() {
  publish({ ...book, page: seedPage() });
}
