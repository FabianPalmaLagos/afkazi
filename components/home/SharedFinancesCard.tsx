import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../../constants/Colors';

export default function SharedFinancesCard() {
    return (
        <View style={styles.wrapper}>
            <Text style={styles.sectionTitle}>Shared Finances</Text>
            <View style={styles.card}>
                <View style={styles.leftContent}>
                    <Text style={styles.label}>Total Available</Text>
                    <Text style={styles.amount}>$4,250.00</Text>
                    <TouchableOpacity style={styles.linkContainer}>
                        <Text style={styles.linkText}>View Details</Text>
                        <Ionicons name="arrow-forward" size={16} color={Colors.light.tint} />
                    </TouchableOpacity>
                </View>
                <View style={styles.iconBlock}>
                    <Ionicons name="wallet-outline" size={32} color={Colors.light.tint} />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: { marginBottom: 24 },
    sectionTitle: { fontSize: 18, fontWeight: '600', color: Colors.light.text, marginBottom: 16 },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 24,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: Colors.light.tint,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.05,
        shadowRadius: 20,
        elevation: 3,
    },
    leftContent: { flex: 1 },
    label: { fontSize: 14, color: '#8E8E93', marginBottom: 8 },
    amount: { fontSize: 32, fontWeight: '800', color: Colors.light.tint, marginBottom: 8 },
    linkContainer: { flexDirection: 'row', alignItems: 'center' },
    linkText: { fontSize: 14, fontWeight: '600', color: Colors.light.tint, marginRight: 4 },
    iconBlock: {
        width: 64,
        height: 64,
        borderRadius: 20,
        backgroundColor: '#FFF0F5',
        justifyContent: 'center',
        alignItems: 'center',
    }
});
