// Copyright © 2008-2026 Pioneer Developers. See AUTHORS.txt for details
// Licensed under the terms of the GPL v3. See licenses/GPL-3.txt

#include "attributes.glsl"
#include "lib.glsl"

uniform sampler2D texture0;

in vec4 v_color;

out vec4 frag_color;
out vec4 frag_color1;
out vec4 frag_color2;
out vec3 frag_color3;
out vec3 frag_color4;

void main(void)
{
    frag_color = vec4(0.f);
    frag_color1 = vec4(0.f);
    frag_color2 = 1e-2 * (texture(texture0, gl_PointCoord) * v_color) * material.emission;
    frag_color3 = vec3(0.f);
    frag_color4 = vec3(0.f);
}
