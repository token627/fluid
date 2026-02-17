
// Basic fluid simulation shader using noise and distance fields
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
    vec2 p = -1.0 + 2.0 * uv;
    p.x *= resolution.x / resolution.y;

    // Interaction warp based on touch
    vec2 t = touch / resolution;
    vec2 tp = -1.0 + 2.0 * t;
    tp.x *= resolution.x / resolution.y;
    
    // Distance field from touch
    float d = length(p - tp);
    float touchInfluence = smoothstep(0.5, 0.0, d);
    
    // Color distortion
    vec2 warp = vec2(fbm(p + time * 0.1), fbm(p + time * 0.15));
    
    // Mix colors based on position and warp
    float n = fbm(p * 2.0 + warp + touchInfluence);
    
    vec4 col = mix(color1, color2, smoothstep(-1.0, 1.0, n));
    col = mix(col, color3, smoothstep(0.0, 1.0, n + touchInfluence));
    
    return col;
}
