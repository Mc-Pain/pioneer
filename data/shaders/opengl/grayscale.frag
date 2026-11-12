// Copyright © 2008-2026 Pioneer Developers. See AUTHORS.txt for details
// Licensed under the terms of the GPL v3. See licenses/GPL-3.txt

#include "attributes.glsl"

uniform sampler2D texture0; //diffuse

in vec2 v_texCoord0;

out vec4 frag_color;

void main(void)
{
    vec4 tex_color = texture(texture0, v_texCoord0);

    // original
    frag_color = vec4(tex_color.rgb, 1.f);

    float luma = dot(tex_color.rgb, vec3(0.2126, 0.7152, 0.0722));
    // grayscale
    //frag_color = vec4(vec3(luma), 1.f);

    // sepia
    //frag_color = vec4(vec3(luma) * vec3(1.f, 0.5893, 0.1786), 1.f);
}
