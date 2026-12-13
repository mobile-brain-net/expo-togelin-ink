import { Canvas, Path, Rect, Skia, Text as SkiaText, matchFont } from '@shopify/react-native-skia';
import { Platform, StyleSheet, useWindowDimensions } from 'react-native';

import { inkColors } from '../theme/inkColors';
import { mixClothRgb } from './mixClothRgb';

const PAGE_HEIGHT = 430;

type BuiltPath = ReturnType<ReturnType<typeof Skia.PathBuilder.Make>['build']>;

function inkPath(draw: (builder: ReturnType<typeof Skia.PathBuilder.Make>) => void): BuiltPath {
  const builder = Skia.PathBuilder.Make();
  draw(builder);
  return builder.build();
}

function letterTPath(x: number, y: number, size: number): BuiltPath {
  const sx = (u: number) => x + (u / 100) * size;
  const sy = (u: number) => y + (u / 100) * size;
  return inkPath((b) => {
    b.moveTo(sx(8), sy(8));
    b.lineTo(sx(92), sy(8));
    b.lineTo(sx(92), sy(28));
    b.lineTo(sx(62), sy(28));
    b.lineTo(sx(62), sy(92));
    b.lineTo(sx(38), sy(92));
    b.lineTo(sx(38), sy(28));
    b.lineTo(sx(8), sy(28));
    b.close();
  });
}

function bowlPath(cx: number, top: number, w: number, h: number): BuiltPath {
  return inkPath((b) => {
    b.moveTo(cx - w / 2, top);
    b.lineTo(cx + w / 2, top);
    b.lineTo(cx + w * 0.38, top + h);
    b.lineTo(cx - w * 0.38, top + h);
    b.close();
  });
}

function clothPath(x: number, y: number, w: number, h: number): BuiltPath {
  return inkPath((b) => {
    b.moveTo(x + 10, y + 18);
    b.quadTo(x + w * 0.2, y - 8, x + w * 0.5, y + 10);
    b.quadTo(x + w * 0.82, y + 24, x + w - 8, y + 8);
    b.lineTo(x + w - 14, y + h - 6);
    b.quadTo(x + w * 0.5, y + h + 10, x + 12, y + h - 10);
    b.close();
  });
}

type Props = {
  madderScoops: number;
  woadScoops: number;
};

export function DyePageView({ madderScoops, woadScoops }: Props) {
  const { width: screenWidth } = useWindowDimensions();
  const width = Math.max(320, screenWidth);
  const height = PAGE_HEIGHT;
  const mix = mixClothRgb(madderScoops, woadScoops);
  const fontFamily = Platform.select({ ios: 'Helvetica', default: 'sans-serif' }) ?? 'sans-serif';
  const labelFont = matchFont({ fontFamily, fontSize: 13, fontWeight: '700' });
  const smallFont = matchFont({ fontFamily, fontSize: 11, fontWeight: '600' });

  const madderFill = madderScoops / 12;
  const woadFill = woadScoops / 12;
  const leftCx = width * 0.22;
  const rightCx = width * 0.78;
  const bowlTop = 118;
  const bowlH = 150;
  const bowlW = 118;

  return (
    <Canvas style={{ width, height }}>
      <Rect x={0} y={0} width={width} height={height} color={inkColors.field} />
      <Rect x={16} y={16} width={width - 32} height={height - 24} color={inkColors.page} />
      <Path path={letterTPath(22, 28, 46)} color={inkColors.gold} />
      <SkiaText x={80} y={58} text="Dyer page" font={labelFont} color={inkColors.gold} />
      <SkiaText
        x={80}
        y={76}
        text="Cloth takes the mix of both dyes"
        font={smallFont}
        color={inkColors.muted}
      />

      <Path path={bowlPath(leftCx, bowlTop, bowlW, bowlH)} color={inkColors.bowl} />
      <Path
        path={bowlPath(leftCx, bowlTop + bowlH * (1 - madderFill), bowlW * (0.7 + 0.3 * madderFill), bowlH * madderFill)}
        color={inkColors.madder}
      />
      <SkiaText x={leftCx - 28} y={bowlTop + bowlH + 22} text="Madder" font={labelFont} color={inkColors.gold} />
      <SkiaText
        x={leftCx - 18}
        y={bowlTop + bowlH + 40}
        text={`${madderScoops} scoops`}
        font={smallFont}
        color={inkColors.mark}
      />

      <Path path={bowlPath(rightCx, bowlTop, bowlW, bowlH)} color={inkColors.bowl} />
      <Path
        path={bowlPath(rightCx, bowlTop + bowlH * (1 - woadFill), bowlW * (0.7 + 0.3 * woadFill), bowlH * woadFill)}
        color={inkColors.woad}
      />
      <SkiaText x={rightCx - 20} y={bowlTop + bowlH + 22} text="Woad" font={labelFont} color={inkColors.gold} />
      <SkiaText
        x={rightCx - 18}
        y={bowlTop + bowlH + 40}
        text={`${woadScoops} scoops`}
        font={smallFont}
        color={inkColors.mark}
      />

      <Path path={clothPath(width * 0.3, 132, width * 0.4, 168)} color={mix.hex} />
    </Canvas>
  );
}

export const dyePageStyles = StyleSheet.create({
  canvasWrap: {
    backgroundColor: inkColors.field,
  },
});
