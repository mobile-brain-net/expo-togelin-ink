import { Canvas, Path, Rect, Skia, matchFont, Text as SkiaText } from '@shopify/react-native-skia';
import { Platform, useWindowDimensions } from 'react-native';

import { inkColors } from '../theme/inkColors';
import { mixClothRgb } from './mixClothRgb';

type BuiltPath = ReturnType<ReturnType<typeof Skia.PathBuilder.Make>['build']>;

function yardPath(draw: (builder: ReturnType<typeof Skia.PathBuilder.Make>) => void): BuiltPath {
  const builder = Skia.PathBuilder.Make();
  draw(builder);
  return builder.build();
}

function drapePath(width: number, height: number): BuiltPath {
  const pad = 18;
  return yardPath((b) => {
    b.moveTo(pad, 72);
    b.quadTo(width * 0.25, 28, width * 0.5, 64);
    b.quadTo(width * 0.78, 104, width - pad, 48);
    b.lineTo(width - pad - 8, height - 36);
    b.quadTo(width * 0.5, height - 8, pad + 10, height - 44);
    b.close();
  });
}

function foldPath(width: number, height: number): BuiltPath {
  return yardPath((b) => {
    b.moveTo(width * 0.42, 70);
    b.quadTo(width * 0.5, height * 0.55, width * 0.46, height - 40);
    b.lineTo(width * 0.52, height - 38);
    b.quadTo(width * 0.56, height * 0.55, width * 0.5, 68);
    b.close();
  });
}

type Props = {
  madderScoops: number;
  woadScoops: number;
};

export function ClothYardView({ madderScoops, woadScoops }: Props) {
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();
  const width = Math.max(320, screenWidth);
  const height = Math.max(480, screenHeight - 120);
  const mix = mixClothRgb(madderScoops, woadScoops);
  const fontFamily = Platform.select({ ios: 'Helvetica', default: 'sans-serif' }) ?? 'sans-serif';
  const labelFont = matchFont({ fontFamily, fontSize: 14, fontWeight: '700' });

  const weave: { y: number }[] = [];
  for (let y = 90; y < height - 50; y += 16) {
    weave.push({ y });
  }

  return (
    <Canvas style={{ width, height }}>
      <Rect x={0} y={0} width={width} height={height} color={inkColors.field} />
      <Path path={drapePath(width, height)} color={mix.hex} />
      <Path path={foldPath(width, height)} color="rgba(10,8,0,0.18)" />
      {weave.map((row) => (
        <Rect
          key={`weave-${row.y}`}
          x={28}
          y={row.y}
          width={width - 56}
          height={1.2}
          color="rgba(10,8,0,0.12)"
        />
      ))}
      <SkiaText x={24} y={36} text="Cloth" font={labelFont} color={inkColors.gold} />
    </Canvas>
  );
}
