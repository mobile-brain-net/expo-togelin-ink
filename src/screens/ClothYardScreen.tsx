import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ClothYardView, useInkBook } from '../ink';
import { inkColors } from '../theme/inkColors';

export function ClothYardScreen() {
  const insets = useSafeAreaInsets();
  const { madderScoops, woadScoops, mixLabel, madderName, woadName } = useInkBook();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
    >
      <ClothYardView madderScoops={madderScoops} woadScoops={woadScoops} />
      <View style={styles.copy}>
        <Text style={styles.lead}>{mixLabel}</Text>
        <Text style={styles.sub}>
          {madderName} {madderScoops} scoops with {woadName} {woadScoops} scoops. The yard shows only the cloth.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: inkColors.field,
  },
  copy: {
    paddingHorizontal: 20,
    marginTop: 8,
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
  },
});
