import { LoadingScreen } from '@/components/LoadingScreen';
import { UIOverlay } from '@/components/UIOverlay';
import { PALETTES } from '@/utils/palettes';
import { lazy, Suspense, useEffect, useState } from 'react';
import { Platform, View } from 'react-native';

const FluidCanvas = lazy(() => import('@/components/FluidCanvas').then(module => ({ default: module.FluidCanvas })));

export default function Index() {
    const [currentPalette, setCurrentPalette] = useState(PALETTES[0]);
    const [isSkiaReady, setIsSkiaReady] = useState(Platform.OS !== 'web');

    useEffect(() => {
        if (Platform.OS === 'web') {
            import('@shopify/react-native-skia/lib/module/web').then((module) => {
                module.LoadSkiaWeb({ locateFile: () => '/canvaskit.wasm' }).then(() => {
                    console.log('Web: Skia initialized');
                    setIsSkiaReady(true);
                }).catch((err) => {
                    console.error('Web: Failed to load Skia', err);
                });
            });
        }
    }, []);

    if (!isSkiaReady) {
        return <LoadingScreen />;
    }

    return (
        <View style={{ flex: 1 }}>
            <Suspense fallback={<LoadingScreen />}>
                <FluidCanvas palette={currentPalette} />
            </Suspense>
            <UIOverlay
                currentPaletteName={currentPalette.name}
                onSelectPalette={setCurrentPalette}
            />
        </View>
    );
}
