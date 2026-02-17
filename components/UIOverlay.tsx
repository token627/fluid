import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { PALETTES } from '../utils/palettes';

interface UIOverlayProps {
    currentPaletteName: string;
    onSelectPalette: (palette: any) => void;
}

export const UIOverlay: React.FC<UIOverlayProps> = ({ currentPaletteName, onSelectPalette }) => {
    const router = useRouter();
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);

    return (
        <View style={styles.container} pointerEvents="box-none">
            {/* Top Left Settings Button */}
            <TouchableOpacity
                style={styles.settingsButton}
                onPress={() => setIsSettingsOpen(!isSettingsOpen)}
            >
                <BlurView intensity={30} tint="light" style={StyleSheet.absoluteFill} />
                <Ionicons name="settings-outline" size={24} color="white" />
            </TouchableOpacity>

            {/* Top Right Info Button */}
            <TouchableOpacity
                style={styles.infoButton}
                onPress={() => router.push('/about')}
            >
                <BlurView intensity={30} tint="light" style={StyleSheet.absoluteFill} />
                <Ionicons name="information-circle-outline" size={24} color="white" />
            </TouchableOpacity>

            {/* Settings Menu (Palette Selection) */}
            {isSettingsOpen && (
                <View style={styles.settingsMenu}>
                    <BlurView intensity={50} tint="dark" style={StyleSheet.absoluteFill} />
                    <ScrollView style={styles.menuContent}>
                        <Text style={styles.menuTitle}>Theme</Text>
                        {PALETTES.map((palette) => (
                            <TouchableOpacity
                                key={palette.name}
                                style={[
                                    styles.menuItem,
                                    currentPaletteName === palette.name && styles.activeMenuItem
                                ]}
                                onPress={() => {
                                    onSelectPalette(palette);
                                    // Optional: setIsSettingsOpen(false); // Keep open for now
                                }}
                            >
                                <View style={styles.colorPreview}>
                                    <View style={[styles.colorDot, { backgroundColor: palette.color1 }]} />
                                    <View style={[styles.colorDot, { backgroundColor: palette.color2 }]} />
                                    <View style={[styles.colorDot, { backgroundColor: palette.color3 }]} />
                                </View>
                                <Text style={[
                                    styles.menuItemText,
                                    currentPaletteName === palette.name && styles.activeMenuItemText
                                ]}>
                                    {palette.name}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
    },
    settingsButton: {
        position: 'absolute',
        top: 60,
        left: 20,
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
        zIndex: 20,
    },
    infoButton: {
        position: 'absolute',
        top: 60,
        right: 20,
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
        zIndex: 20,
    },
    settingsMenu: {
        position: 'absolute',
        top: 115,
        left: 20,
        width: 200,
        borderRadius: 20,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        maxHeight: 300,
    },
    menuContent: {
        padding: 15,
    },
    menuTitle: {
        color: 'rgba(255,255,255,0.6)',
        fontSize: 12,
        fontWeight: '600',
        marginBottom: 10,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.05)',
        gap: 12,
    },
    activeMenuItem: {
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 10,
        marginHorizontal: -8,
        paddingHorizontal: 8,
        borderBottomWidth: 0,
    },
    menuItemText: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 16,
    },
    activeMenuItemText: {
        color: '#fff',
        fontWeight: '600',
    },
    colorPreview: {
        flexDirection: 'row',
        gap: -4,
    },
    colorDot: {
        width: 14,
        height: 14,
        borderRadius: 7,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
});


