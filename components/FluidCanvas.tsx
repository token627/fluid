import {
    Canvas,
    Fill,
    Shader,
    Skia,
    useClock,
    vec,
} from '@shopify/react-native-skia';
import React, { useMemo } from 'react';
import { Dimensions, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useDerivedValue, useSharedValue } from 'react-native-reanimated';

// Import the shader source (we'll load it as a string for now, or use a require if configured)
// addressing the issue of direct glsl import in expo without extra config, 
// I will embed the shader string directly here for simplicity if the asset load fails, 
// but for now let's assume I can read it or paste it.
// Actually, to avoid metro config issues with .glsl extensions which might happen in default expo setup,
// I will define the shader string here or read it. 
// For this robust implementation, I'll put the shader code in a constant in this file 
// OR use the one I just wrote if I can read it. 
// Let's rely on a require or just hardcode it for safety since I can't easily change metro config in this environment safely.
// Wait, I can just read the file I created. But `Skia.RuntimeEffect.Make` needs a string.
// I'll stick to defining it here to avoid runtime file reading issues in Expo Go without a babel plugin.
// Actually, I'll just copy the content of the shader I wrote into a TS file to be safe.

const fluidShader = `
uniform vec2 resolution;
uniform vec2 touch;
uniform float time;
uniform vec4 color1;
uniform vec4 color2;
uniform vec4 color3;

// Minimalist 2D noise function
float hash(vec2 p) {
    p = 50.0 * fract(p * 0.3183099 + vec2(0.71, 0.113));
    return -1.0 + 2.0 * fract(p.x * p.y * (p.x + p.y));
}

float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

// Fractal Brownian Motion for fluid texture
float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
    for (int i = 0; i < 5; i++) {
        v += a * noise(p);
        p = rot * p * 2.0 + vec2(100.0);
        a *= 0.5;
    }
    return v;
}

vec4 main(vec2 xy) {
    vec2 uv = xy / resolution;
    // Fix aspect ratio
    vec2 p = -1.0 + 2.0 * uv;
    p.x *= resolution.x / resolution.y;

    // Interaction warp based on touch
    vec2 t = touch / resolution;
    vec2 tp = -1.0 + 2.0 * t;
    tp.x *= resolution.x / resolution.y;
    
    // Distance field from touch
    float d = length(p - tp);
    // Smooth falloff
    float touchInfluence = smoothstep(0.5, 0.0, d);
    
    // Time varying warp
    vec2 warp = vec2(fbm(p + time * 0.1), fbm(p + time * 0.15));
    
    // Mix colors based on position and warp
    float n = fbm(p * 3.0 + warp + touchInfluence * 2.0);
    
    // Color mixing
    vec4 c1 = color1;
    vec4 c2 = color2;
    vec4 c3 = color3;

    vec4 col = mix(c1, c2, smoothstep(-0.5, 0.5, n));
    col = mix(col, c3, smoothstep(0.2, 0.8, n + touchInfluence));
    
    return col;
}
`;

interface FluidCanvasProps {
    palette: {
        color1: string;
        color2: string;
        color3: string;
    };
}

const { width, height } = Dimensions.get('window');

export const FluidCanvas: React.FC<FluidCanvasProps> = ({ palette }) => {
    const clock = useClock();
    const touchX = useSharedValue(width / 2);
    const touchY = useSharedValue(height / 2);

    console.log("FluidCanvas: Rendering component");

    const runtimeEffect = useMemo(() => Skia.RuntimeEffect.Make(fluidShader), []);

    const gesture = Gesture.Pan()
        .onChange((e) => {
            touchX.value = e.absoluteX;
            touchY.value = e.absoluteY;
        });

    const uniforms = useDerivedValue(() => {
        const time = clock.value / 1000;
        const c1 = Skia.Color(palette.color1);
        const c2 = Skia.Color(palette.color2);
        const c3 = Skia.Color(palette.color3);

        return {
            resolution: vec(width, height),
            touch: vec(touchX.value, touchY.value),
            time: time,
            color1: c1,
            color2: c2,
            color3: c3,
        };
    }, [clock, palette]);

    if (!runtimeEffect) {
        return <View style={{ flex: 1, backgroundColor: 'black' }} />;
    }

    return (
        <GestureDetector gesture={gesture}>
            <View style={{ flex: 1 }}>
                <Canvas style={{ flex: 1 }}>
                    <Fill>
                        <Shader source={runtimeEffect} uniforms={uniforms} />
                    </Fill>
                </Canvas>
            </View>
        </GestureDetector>
    );
};
