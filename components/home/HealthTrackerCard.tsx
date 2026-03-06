import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../../constants/Colors';

export default function HealthTrackerCard() {
    return (
        <View style={styles.wrapper}>
            <Text style={styles.sectionTitle}>Health & Cycle Tracker</Text>
            <TouchableOpacity style={styles.card}>
                <View style={styles.iconBlock}>
                    <Ionicons name="water" size={24} color="#FF6B81" />
                </View>
                <View style={styles.textContent}>
                    <Text style={styles.title}>Ovulation in 2 days</Text>
                    <Text style={styles.subtitle}>Sarah's current phase: Follicular</Text>
                </View>
                <Ionicons name="chevron-forward" size={24} color="#D1D1D6" />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: { marginBottom: 24 },
    sectionTitle: { fontSize: 18, fontWeight: '600', color: Colors.light.text, marginBottom: 16 },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.03,
        shadowRadius: 10,
        elevation: 2,
    },
    iconBlock: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#FFF0F5',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    textContent: { flex: 1 },
    title: { fontSize: 16, fontWeight: '700', color: Colors.light.text, marginBottom: 4 },
    subtitle: { fontSize: 13, color: '#8E8E93' },
});
