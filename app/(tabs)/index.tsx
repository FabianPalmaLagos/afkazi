import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import HealthTrackerCard from '../../components/home/HealthTrackerCard';
import HomeHeader from '../../components/home/HomeHeader';
import NextPlanCard from '../../components/home/NextPlanCard';
import SharedFinancesCard from '../../components/home/SharedFinancesCard';
import { Colors } from '../../constants/Colors';

export default function Home() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <HomeHeader />
      <SharedFinancesCard />
      <HealthTrackerCard />
      <NextPlanCard />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  content: {
    padding: 24,
    paddingTop: 60, // Safe area padding simulation
  }
});
