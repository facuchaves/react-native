import React from 'react';
import { NavigationContainer, DarkTheme, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import EntitiesList from '../components/EntitiesList';
import CreateEntityScreen from '../screens/CreateEntityScreen';
import EditEntityScreen from '../screens/EditEntityScreen';
import EntityDetailScreen from '../screens/EntityDetailScreen';
import PatchEntityScreen from '../screens/PatchEntityScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { useTheme } from '../theme';
import { HomeStackParamList, RootTabParamList } from './types';

const Tab = createBottomTabNavigator<RootTabParamList>();
const Stack = createNativeStackNavigator<HomeStackParamList>();

const HomeStack = () => {
  const { t } = useTranslation();

  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Entities"
        component={EntitiesList}
        options={{ title: t('entity.list.title') }}
      />
      <Stack.Screen
        name="EntityDetail"
        component={EntityDetailScreen}
        options={{ title: t('entity.detail.title') }}
      />
      <Stack.Screen
        name="CreateEntity"
        component={CreateEntityScreen}
        options={{ title: t('entity.add.title') }}
      />
      <Stack.Screen
        name="EditEntity"
        component={EditEntityScreen}
        options={{ title: t('entity.edit.title') }}
      />
      <Stack.Screen
        name="PatchEntity"
        component={PatchEntityScreen}
        options={{ title: t('entity.patch.title') }}
      />
    </Stack.Navigator>
  );
};

const AppNavigator = () => {
  const { isDark } = useTheme();
  const { t } = useTranslation();

  return (
    <NavigationContainer theme={isDark ? DarkTheme : DefaultTheme}>
      <Tab.Navigator>
        <Tab.Screen
          name="Home"
          component={HomeStack}
          options={{ title: t('entity.list.title'), headerShown: false }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{ title: t('profile.title') }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
