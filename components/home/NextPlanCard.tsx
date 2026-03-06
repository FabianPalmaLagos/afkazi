import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../../constants/Colors';

export default function NextPlanCard() {
    return (
        <View style={styles.wrapper}>
            <View style={styles.headerRow}>
                <Text style={styles.sectionTitle}>Our Next Plan</Text>
                <TouchableOpacity><Text style={styles.seeAll}>See all</Text></TouchableOpacity>
            </View>
            <View style={styles.cardContainer}>
                {/* Using a placeholder gradient/color since we don't have remote image assets yet */}
                <View style={[styles.imagePlaceholder, { backgroundColor: '#AEC6CF' }]}>
                    <View style={styles.overlay}>
                        <View style={styles.textContent}>
                            <Text style={styles.title}>Weekend Getaway</Text>
                            <View style={styles.dateRow}>
                                <Ionicons name="calendar-outline" size={14} color="#666" />
                                <Text style={styles.dateText}>Oct 12 - Oct 14</Text>
                            </View>
                        </View>
                        <View style={styles.iconCircle}>
                            <Ionicons name="car" size={20} color="#FFF" />
                        </View>
                    </View>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: { marginBottom: 32 },
    headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
    sectionTitle: { fontSize: 18, fontWeight: '600', color: Colors.light.text },
    seeAll: { fontSize: 14, color: Colors.light.tint, fontWeight: '600' },
    cardContainer: {
        borderRadius: 24,
        overflow: 'hidden',
        height: 180,
    },
    imagePlaceholder: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    overlay: {
        backgroundColor: '#FFFFFF',
        margin: 12,
        borderRadius: 16,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    textContent: { flex: 1 },
    title: { fontSize: 16, fontWeight: '700', color: Colors.light.text, marginBottom: 4 },
    dateRow: { flexDirection: 'row', alignItems: 'center' },
    dateText: { fontSize: 13, color: '#666', marginLeft: 6 },
    iconCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.light.tint,
        justifyContent: 'center',
        alignItems: 'center',
    }
});
