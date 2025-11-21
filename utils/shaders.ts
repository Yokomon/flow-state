/**
 * Vertex Shader
 * Standard transformation with normal and UV passing.
 */
export const ditherVertexShader = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

/**
 * Fragment Shader
 * Implements an ordered dithering algorithm (Bayer Matrix) to simulate
 * retro computer graphics shading.
 */
export const ditherFragmentShader = `
  uniform vec3 uColor;
  uniform vec3 uLightColor;
  uniform float uTime;
  uniform float uPixelScale;
  
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  // 4x4 Bayer Matrix for Ordered Dithering
  const mat4 bayerMatrix = mat4(
    vec4(0.0/16.0, 12.0/16.0, 3.0/16.0, 15.0/16.0),
    vec4(8.0/16.0, 4.0/16.0, 11.0/16.0, 7.0/16.0),
    vec4(2.0/16.0, 14.0/16.0, 1.0/16.0, 13.0/16.0),
    vec4(10.0/16.0, 6.0/16.0, 9.0/16.0, 5.0/16.0)
  );

  float getBayer(vec2 pixelPos) {
    int x = int(mod(pixelPos.x, 4.0));
    int y = int(mod(pixelPos.y, 4.0));
    
    if (x == 0 && y == 0) return bayerMatrix[0][0];
    if (x == 0 && y == 1) return bayerMatrix[0][1];
    if (x == 0 && y == 2) return bayerMatrix[0][2];
    if (x == 0 && y == 3) return bayerMatrix[0][3];
    
    if (x == 1 && y == 0) return bayerMatrix[1][0];
    if (x == 1 && y == 1) return bayerMatrix[1][1];
    if (x == 1 && y == 2) return bayerMatrix[1][2];
    if (x == 1 && y == 3) return bayerMatrix[1][3];
    
    if (x == 2 && y == 0) return bayerMatrix[2][0];
    if (x == 2 && y == 1) return bayerMatrix[2][1];
    if (x == 2 && y == 2) return bayerMatrix[2][2];
    if (x == 2 && y == 3) return bayerMatrix[2][3];
    
    if (x == 3 && y == 0) return bayerMatrix[3][0];
    if (x == 3 && y == 1) return bayerMatrix[3][1];
    if (x == 3 && y == 2) return bayerMatrix[3][2];
    if (x == 3 && y == 3) return bayerMatrix[3][3];
    
    return 0.0;
  }

  void main() {
    // Basic Lighting (Directional)
    vec3 lightDir = normalize(vec3(1.0, 1.0, 1.0));
    float diff = max(dot(vNormal, lightDir), 0.0);
    
    // Ambient
    float ambient = 0.15;
    float intensity = diff + ambient;
    
    // Screen coordinates for dithering
    vec2 pixelCoord = gl_FragCoord.xy / uPixelScale;
    float ditherValue = getBayer(pixelCoord);
    
    // Thresholding
    // We create a few bands of dither
    float outputIntensity = 0.0;
    
    if (intensity > ditherValue + 0.6) {
      outputIntensity = 1.0;
    } else if (intensity > ditherValue + 0.2) {
      outputIntensity = 0.6; // Mid-tone
    } else if (intensity > ditherValue - 0.2) {
      outputIntensity = 0.2; // Dark-tone
    } else {
      outputIntensity = 0.0; // Shadow
    }

    // Color Mix: Mix between black and the uniform color based on intensity
    vec3 finalColor = mix(vec3(0.05, 0.05, 0.05), uColor, outputIntensity);

    // Add a subtle scanline effect
    float scanline = sin(gl_FragCoord.y * 0.5 + uTime * 5.0) * 0.02;
    finalColor += scanline;

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;
