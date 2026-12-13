import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  DyePageView,
  keepInkRecipe,
  nudgeMadderScoops,
  nudgeWoadScoops,
  resetInkPage,
  useInkBook,
} from '../ink';
import type { InkStackParamList } from '../navigation/InkNavigator';
import { inkColors } from '../theme/inkColors';

type Props = NativeStackScreenProps<InkStackParamList, 'DyePage'>;

export function DyePageScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { madderScoops, woadScoops, madderName, woadName, mixLabel, clothHex } = useInkBook();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={{ paddingBottom: insets.bottom + 28 }}
    >
      <DyePageView madderScoops={madderScoops} woadScoops={woadScoops} />
      <View style={styles.content}>
        <View style={[styles.swatch, { backgroundColor: clothHex }]} />
        <Text style={styles.lead}>{mixLabel}</Text>
        <Text style={styles.sub}>
          Change a scoop count. The cloth on the page is the mix of {madderName} and {woadName}.
        </Text>

        <Text style={styles.choiceLabel}>{madderName}</Text>
        <View style={styles.row}>
          <Pressable accessibilityRole="button" onPress={() => nudgeMadderScoops(-1)} style={styles.step}>
            <Text style={styles.stepLabel}>Less</Text>
          </Pressable>
          <Text style={styles.amount}>{madderScoops} scoops</Text>
          <Pressable accessibilityRole="button" onPress={() => nudgeMadderScoops(1)} style={styles.step}>
            <Text style={styles.stepLabel}>More</Text>
          </Pressable>
        </View>

        <Text style={styles.choiceLabel}>{woadName}</Text>
        <View style={styles.row}>
          <Pressable accessibilityRole="button" onPress={() => nudgeWoadScoops(-1)} style={styles.step}>
            <Text style={styles.stepLabel}>Less</Text>
          </Pressable>
          <Text style={styles.amount}>{woadScoops} scoops</Text>
          <Pressable accessibilityRole="button" onPress={() => nudgeWoadScoops(1)} style={styles.step}>
            <Text style={styles.stepLabel}>More</Text>
          </Pressable>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => {
            keepInkRecipe();
          }}
          style={styles.primary}
        >
          <Text style={styles.primaryLabel}>Keep this mix</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={() => resetInkPage()} style={styles.ghost}>
          <Text style={styles.ghostLabel}>Reset page</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('RecipeList')}
          style={styles.link}
        >
          <Text style={styles.linkLabel}>Open recipes</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('ClothYard')}
          style={styles.link}
        >
          <Text style={styles.linkLabel}>Open cloth large</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('InkRecord')}
          style={styles.link}
        >
          <Text style={styles.linkLabel}>Open ink record</Text>
        </Pressable>
      </View>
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
    marginTop: 4,
  },
  swatch: {
    height: 18,
    borderRadius: 9,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(212,175,55,0.35)',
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
    marginBottom: 16,
  },
  choiceLabel: {
    color: inkColors.gold,
    fontSize: 13,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    marginBottom: 8,
    marginTop: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  step: {
    backgroundColor: 'rgba(212,175,55,0.14)',
    borderColor: inkColors.gold,
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  stepLabel: {
    color: inkColors.gold,
    fontWeight: '700',
  },
  amount: {
    flex: 1,
    color: inkColors.mark,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  primary: {
    backgroundColor: inkColors.gold,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  primaryLabel: {
    color: inkColors.field,
    fontWeight: '800',
    fontSize: 16,
  },
  ghost: {
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
    borderWidth: 1,
    borderColor: 'rgba(212,175,55,0.4)',
  },
  ghostLabel: {
    color: inkColors.gold,
    fontWeight: '700',
  },
  link: {
    paddingVertical: 12,
  },
  linkLabel: {
    color: inkColors.gold,
    fontSize: 16,
    fontWeight: '600',
  },
});
