// Copyright © 2008-2026 Pioneer Developers. See AUTHORS.txt for details
// Licensed under the terms of the GPL v3. See licenses/GPL-3.txt

#include "attributes.glsl"

uniform sampler2D texture0;
uniform sampler2D texture1;

in vec2 v_texCoord0;

out vec4 frag_color;

uniform bool horizontal;
uniform float weight[5] = float[] (0.227027, 0.1945946, 0.1216216, 0.054054, 0.016216);

void main(void)
{
    vec4 tex_color = texture(texture0, v_texCoord0);
    vec4 bloom_color = texture(texture1, v_texCoord0);

    float luma_bloom = dot(bloom_color.rgb, vec3(0.2126, 0.7152, 0.0722));

    vec3 combined = tex_color.rgb + bloom_color.rgb * luma_bloom;
    frag_color = vec4(combined, 1.f);
}
