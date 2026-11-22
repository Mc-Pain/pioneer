// Copyright © 2008-2026 Pioneer Developers. See AUTHORS.txt for details
// Licensed under the terms of the GPL v3. See licenses/GPL-3.txt

#include "attributes.glsl"

uniform sampler2D texture0; //diffuse

in vec2 v_texCoord0;

out vec4 frag_color;

void main(void)
{
    vec4 tex_color = texture(texture0, v_texCoord0);

    float luma = dot(tex_color.rgb, vec3(0.2126, 0.7152, 0.0722));
    if (luma > 0.95) {
        frag_color = vec4(tex_color.rgb, 1.f);
    } else {
        frag_color = vec4(0.f, 0.f, 0.f, 1.f);
    }
}
