import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { ClothYardScreen } from '../screens/ClothYardScreen';
import { DyePageScreen } from '../screens/DyePageScreen';
import { InkRecordScreen } from '../screens/InkRecordScreen';
import { RecipeListScreen } from '../screens/RecipeListScreen';
import { inkColors } from '../theme/inkColors';

export type InkStackParamList = {
  DyePage: undefined;
  RecipeList: undefined;
  ClothYard: undefined;
  InkRecord: undefined;
};

const Stack = createNativeStackNavigator<InkStackParamList>();

const inkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: inkColors.field,
    card: inkColors.field,
    primary: inkColors.gold,
    text: inkColors.mark,
    border: inkColors.gold,
    notification: inkColors.gold,
  },
};

export function InkNavigator() {
  return (
    <NavigationContainer theme={inkTheme}>
      <Stack.Navigator
        initialRouteName="DyePage"
        screenOptions={{
          headerStyle: { backgroundColor: inkColors.field },
          headerTintColor: inkColors.gold,
          headerTitleStyle: { fontWeight: '700' },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: inkColors.field },
        }}
      >
        <Stack.Screen
          name="DyePage"
          component={DyePageScreen}
          options={{ title: 'Togelin ink book' }}
        />
        <Stack.Screen name="RecipeList" component={RecipeListScreen} options={{ title: 'Recipes' }} />
        <Stack.Screen name="ClothYard" component={ClothYardScreen} options={{ title: 'Cloth' }} />
        <Stack.Screen name="InkRecord" component={InkRecordScreen} options={{ title: 'Ink record' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
