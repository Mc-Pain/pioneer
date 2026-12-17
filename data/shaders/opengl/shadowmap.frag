// Copyright © 2008-2026 Pioneer Developers. See AUTHORS.txt for details
// Licensed under the terms of the GPL v3. See licenses/GPL-3.txt

#include "attributes.glsl"

uniform sampler2D texture_position;
uniform sampler2D texture_accumulator;
uniform sampler2D texture_shadowmap;

in vec2 v_texCoord0;

out vec4 frag_color;

void main(void)
{
    frag_color = texture(texture_accumulator, v_texCoord0);

    vec4 frag_pos = texture(texture_position, v_texCoord0);
    vec4 shad_pos = frag_pos;
    shad_pos /= shad_pos.w;
    shad_pos.xyz = shad_pos.xyz * 0.5 + 0.5;

    float closestDepth = texture(texture_shadowmap, shad_pos.xy).r;
    float currentDepth = shad_pos.z;
    float shadow = currentDepth > closestDepth ? 1.0 : 0.0;
    frag_color.r += shadow;

    frag_color = texture(texture_shadowmap, v_texCoord0 / vec2(1024.0, 1024.0) * vec2(1280.0, 720.0));
}
