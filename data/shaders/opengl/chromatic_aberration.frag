// Copyright © 2008-2026 Pioneer Developers. See AUTHORS.txt for details
// Licensed under the terms of the GPL v3. See licenses/GPL-3.txt

#include "attributes.glsl"

uniform sampler2D texture0;

in vec2 v_texCoord0;

out vec4 frag_color;

uniform bool horizontal;
uniform float weight[5] = float[] (0.227027, 0.1945946, 0.1216216, 0.054054, 0.016216);

void main(void)
{
    vec2 texSize = textureSize(texture0, 0).xy;
    vec2 texCoord = gl_FragCoord.xy / texSize;
    vec2 direction = texCoord - vec2(0.5f, 0.5f);

    float r_offset = 0.009f;
    float g_offset = 0.006f;
    float b_offset = -0.006f;
    vec3 aberration_color = vec3(0.f);
    aberration_color.r = texture(texture0, texCoord + (direction * vec2(r_offset))).r;
    aberration_color.g = texture(texture0, texCoord + (direction * vec2(g_offset))).g;
    aberration_color.b = texture(texture0, texCoord + (direction * vec2(b_offset))).b;

    frag_color = vec4(aberration_color.rgb, 1.f);
}
