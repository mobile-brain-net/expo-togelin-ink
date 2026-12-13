import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { clothMixLabel, mixClothRgb, openInkRecipe, useInkBook } from '../ink';
import { MADDER_DYE, WOAD_DYE } from '../ink/inkTypes';
import { inkColors } from '../theme/inkColors';

export function RecipeListScreen() {
  const insets = useSafeAreaInsets();
  const { recipes } = useInkBook();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 28 }]}
    >
      <Text style={styles.lead}>Each kept mix lists both dyes and both amounts.</Text>
      <Text style={styles.sub}>Open a row to put that mix back on the dyer page. The cloth follows.</Text>
      {recipes.length === 0 ? (
        <Text style={styles.empty}>No mixes kept yet.</Text>
      ) : (
        recipes.map((row) => {
          const mix = mixClothRgb(row.madderScoops, row.woadScoops);
          return (
            <Pressable
              key={row.id}
              accessibilityRole="button"
              onPress={() => {
                openInkRecipe(row.id);
              }}
              style={styles.card}
            >
              <View style={[styles.dot, { backgroundColor: mix.hex }]} />
              <View style={styles.copy}>
                <Text style={styles.weight}>{clothMixLabel(mix)}</Text>
                <Text style={styles.place}>
                  {MADDER_DYE} {row.madderScoops} · {WOAD_DYE} {row.woadScoops}
                </Text>
              </View>
            </Pressable>
          );
        })
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: inkColors.field,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  lead: {
    color: inkColors.gold,
    fontSize: 22,
    fontWeight: '700',
  },
  sub: {
    color: inkColors.muted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
    marginBottom: 18,
  },
  empty: {
    color: inkColors.muted,
    fontSize: 16,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: 'rgba(212,175,55,0.08)',
    borderColor: 'rgba(212,175,55,0.35)',
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 10,
  },
  dot: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: inkColors.gold,
  },
  copy: {
    flex: 1,
  },
  weight: {
    color: inkColors.mark,
    fontSize: 17,
    fontWeight: '700',
  },
  place: {
    color: inkColors.gold,
    fontSize: 13,
    marginTop: 2,
  },
});
