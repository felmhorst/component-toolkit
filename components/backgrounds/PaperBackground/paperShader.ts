
// language=GLSL
export const paperVertexShader = `
    varying vec2 vUv;
    
    void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
`;

// language=GLSL
export const paperFragmentShader = `
    uniform vec3 uPaperColor;
    uniform vec3 uStainColor;
    uniform float uAspect;
    varying vec2 vUv;
    
    float hash(vec2 point) {
        return fract(sin(dot(point, vec2(127.1, 311.7))) * 43758.5453);
    }
    
    float valueNoise(vec2 point) {
        vec2 cell = floor(point);
        vec2 local = fract(point);
        vec2 blend = local * local * (3.0 - 2.0 * local);
        float bottom = mix(hash(cell), hash(cell + vec2(1.0, 0.0)), blend.x);
        float top = mix(hash(cell + vec2(0.0, 1.0)), hash(cell + vec2(1.0, 1.0)), blend.x);
        return mix(bottom, top, blend.y);
    }
    
    // fractal bronian motion to create organic shapes
    float fbm(vec2 point) {
        float sum = 0.0;
        float amplitude = 0.5;
        for (int octave = 0; octave < 5; octave++) {
            sum += amplitude * valueNoise(point);
            point *= 2.0;
            amplitude *= 0.5;
        }
        return sum;
    }
    
    void main() {
        vec2 uv = vec2(vUv.x * uAspect, vUv.y);
        float stains = smoothstep(0.5, 0.78, fbm(uv * 3.0));
        float fibers = valueNoise(uv * vec2(150.0,300.0));
        float grain = hash(gl_FragCoord.xy);
        float vignette = smoothstep(0.35, 0.8, distance(vUv, vec2(0.5)));

        vec3 color = mix(uPaperColor, uStainColor, stains * 0.5);
        color = mix(color, uStainColor * 0.6, vignette * 0.6);
        color *= 0.93 + 0.04 * fibers + 0.03 * grain;

        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
    }
`;