// Copyright © 2008-2026 Pioneer Developers. See AUTHORS.txt for details
// Licensed under the terms of the GPL v3. See licenses/GPL-3.txt

#include "attributes.glsl"

out vec2 v_texCoord0;

uniform sampler2D texture_linear;
uniform int mipmaps;
out float exposure;

void main(void)
{
    gl_Position = uViewProjectionMatrix * vec4(a_vertex.xy, 0.0, 1.0);
    v_texCoord0 = a_uv0.xy;

    // this is really dumb
    vec3 mean_pixel = vec3(0.f);
    float max_intensity = 0.f;
    ivec2 size = textureSize(texture_linear, 4);
    for (int x = 0; x < size.x; ++x) {
        for (int y = 0; y < size.y; ++y) {
            vec3 pixel_color = texelFetch(texture_linear, ivec2(x, y), 4).rgb;
            mean_pixel += pixel_color / (size.x * size.y);
            max_intensity = max(dot(pixel_color, vec3(0.2126, 0.7152, 0.0722)), max_intensity);
        }
    }
    //float intensity = clamp(dot(mean_pixel, vec3(0.2126, 0.7152, 0.0722)), 1e-4, 1e4);
    //exposure = 0.1f / intensity;

    exposure = clamp(1 / max_intensity, 1e-4, 1e4);
}
