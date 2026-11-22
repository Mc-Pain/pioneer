// Copyright © 2008-2026 Pioneer Developers. See AUTHORS.txt for details
// Licensed under the terms of the GPL v3. See licenses/GPL-3.txt

#include "attributes.glsl"

uniform sampler2D texture0; //diffuse

in vec2 v_texCoord0;

out vec4 frag_color;

uniform bool horizontal;
uniform float weight[5] = float[] (0.227027, 0.1945946, 0.1216216, 0.054054, 0.016216);

void main(void)
{
    vec2 tex_offset = 1.0 / textureSize(texture0, 0); // gets size of single texel
    vec3 result = texture(texture0, v_texCoord0).rgb * weight[0]; // current fragment's contribution

    for (int i = 1; i < 5; ++i) {
        if (horizontal) {
            result += texture(texture0, v_texCoord0 + vec2(tex_offset.x * i, 0.0)).rgb * weight[i];
            result += texture(texture0, v_texCoord0 - vec2(tex_offset.x * i, 0.0)).rgb * weight[i];
        } else {
            result += texture(texture0, v_texCoord0 + vec2(0.0, tex_offset.y * i)).rgb * weight[i];
            result += texture(texture0, v_texCoord0 - vec2(0.0, tex_offset.y * i)).rgb * weight[i];
        }
    }

    frag_color = vec4(result, 1.0);
}
