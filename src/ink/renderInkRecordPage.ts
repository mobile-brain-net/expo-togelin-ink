import { inkColors } from '../theme/inkColors';
import { MADDER_DYE, WOAD_DYE } from './inkTypes';
import type { InkRecipe } from './inkTypes';
import { clothMixLabel, mixClothRgb } from './mixClothRgb';

function escapeInkPage(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function renderInkRecordPage(input: {
  madderScoops: number;
  woadScoops: number;
  recipes: readonly InkRecipe[];
}): string {
  const mix = mixClothRgb(input.madderScoops, input.woadScoops);
  const lead = `${clothMixLabel(mix)}. ${MADDER_DYE} ${input.madderScoops} scoops. ${WOAD_DYE} ${input.woadScoops} scoops.`;
  const recipeLines =
    input.recipes.length === 0
      ? '<p class="empty">No mixes kept yet.</p>'
      : `<ul>${input.recipes
          .slice(0, 24)
          .map((row) => {
            const rowMix = mixClothRgb(row.madderScoops, row.woadScoops);
            return `<li><span>${escapeInkPage(clothMixLabel(rowMix))}</span><em>${escapeInkPage(
              `${MADDER_DYE} ${row.madderScoops} · ${WOAD_DYE} ${row.woadScoops}`,
            )}</em></li>`;
          })
          .join('')}</ul>`;

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
  body { margin: 0; padding: 24px 20px 48px; background: ${inkColors.field}; color: ${inkColors.mark}; font-family: sans-serif; }
  h1 { font-size: 28px; margin: 0 0 8px; color: ${inkColors.gold}; }
  .lead { color: ${inkColors.gold}; font-size: 16px; line-height: 1.4; margin: 0 0 6px; }
  .swatch { width: 100%; height: 72px; border-radius: 12px; background: ${mix.hex}; margin: 16px 0 8px; }
  h2 { font-size: 13px; letter-spacing: 0.4px; text-transform: uppercase; color: ${inkColors.muted}; margin: 22px 0 0; }
  ul { list-style: none; padding: 0; margin: 0; }
  li { padding: 10px 0; border-top: 1px solid rgba(212,175,55,0.28); font-size: 17px; }
  em { font-style: normal; display: block; margin-top: 2px; color: ${inkColors.gold}; font-size: 13px; }
  .empty { color: ${inkColors.muted}; }
</style>
</head>
<body>
  <h1>Ink record</h1>
  <p class="lead">${escapeInkPage(lead)}</p>
  <div class="swatch"></div>
  <h2>Kept mixes</h2>
  ${recipeLines}
</body>
</html>`;
}
