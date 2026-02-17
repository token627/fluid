import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming
} from 'react-native-reanimated';

export const LoadingScreen = () => {
    const progress = useSharedValue(0);

    useEffect(() => {
        progress.value = withRepeat(
            withSequence(
                withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
                withTiming(0, { duration: 1500, easing: Easing.inOut(Easing.ease) })
            ),
            -1,
            true
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        width: `${progress.value * 100}%`,
        opacity: Math.max(0.3, progress.value), // Keep it slightly visible always
    }));

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <View style={styles.progressContainer}>
                    <Animated.View style={[styles.progressBar, animatedStyle]} />
                </View>
                <Text style={styles.text}>Izhaan&apos;s playground</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        width: '60%',
        alignItems: 'center',
        gap: 20,
    },
    progressContainer: {
        width: '100%',
        height: 4,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 2,
        overflow: 'hidden',
    },
    progressBar: {
        height: '100%',
        backgroundColor: '#4facfe', // Match app theme blue
        borderRadius: 2,
    },
    text: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 12,
        fontStyle: 'italic',
        letterSpacing: 1,
        fontFamily: 'System', // Use default system font for elegance
    },
});
