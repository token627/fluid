import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { Stack, useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function About() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <Stack.Screen options={{ headerShown: false }} />
            <View style={styles.background}>
                <View style={[styles.orb, styles.orb1]} />
                <View style={[styles.orb, styles.orb2]} />
                <BlurView intensity={80} tint="dark" style={StyleSheet.absoluteFill} />
            </View>

            <View style={styles.content}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={28} color="white" />
                </TouchableOpacity>

                <View style={styles.headerContainer}>
                    <Text style={styles.appName}>IzhFluid</Text>
                    <View style={styles.separator} />
                </View>

                <View style={styles.infoContainer}>
                    <Text style={styles.dedication}>This is for Izhaan</Text>

                    <View style={styles.divider} />

                    <Text style={styles.developerLabel}>Developer</Text>
                    <Text style={styles.developerName}>Made with Love By Token</Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
        justifyContent: 'center',
        alignItems: 'center',
    },
    background: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
    },
    orb: {
        position: 'absolute',
        width: 300,
        height: 300,
        borderRadius: 150,
        opacity: 0.5,
    },
    orb1: {
        backgroundColor: '#4facfe',
        top: '20%',
        left: '10%',
    },
    orb2: {
        backgroundColor: '#00f2fe',
        bottom: '20%',
        right: '10%',
    },
    content: {
        width: '85%',
        padding: 30,
        borderRadius: 25,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
    },
    backButton: {
        position: 'absolute',
        top: 20,
        left: 20,
        zIndex: 10,
    },
    headerContainer: {
        marginBottom: 40,
        alignItems: 'center',
        width: '100%',
    },
    appName: {
        fontSize: 42,
        fontWeight: '800',
        color: '#fff',
        letterSpacing: 2,
        textShadowColor: 'rgba(0, 242, 254, 0.5)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 20,
    },
    separator: {
        width: 60,
        height: 4,
        backgroundColor: '#4facfe',
        borderRadius: 2,
        marginTop: 10,
    },
    infoContainer: {
        alignItems: 'center',
        width: '100%',
    },
    dedication: {
        fontSize: 24,
        fontWeight: '600',
        color: 'rgba(255,255,255,0.9)',
        marginBottom: 30,
        textAlign: 'center',
        fontStyle: 'italic',
    },
    divider: {
        width: '100%',
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.2)',
        marginBottom: 30,
    },
    developerLabel: {
        fontSize: 14,
        textTransform: 'uppercase',
        letterSpacing: 3,
        color: 'rgba(255,255,255,0.5)',
        marginBottom: 8,
    },
    developerName: {
        fontSize: 18,
        fontWeight: '500',
        color: '#fff',
    }
});
