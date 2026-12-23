// Copyright © 2008-2026 Pioneer Developers. See AUTHORS.txt for details
// Licensed under the terms of the GPL v3. See licenses/GPL-3.txt

#include "attributes.glsl"
#include "lib.glsl"

uniform samplerCube texture0;

in vec3 v_texCoord;

out vec4 frag_color;
out vec4 frag_color1;
out vec4 frag_color2;
out vec3 frag_color3;
out vec3 frag_color4;

void main( void )
{
    frag_color = vec4(0.f);
    frag_color1 = vec4(0.f);
    frag_color2 = 1e-4 * vec4(texture( texture0, v_texCoord ).xyz * material.emission.xyz * vec3(0.8), 1.0);
    frag_color3 = vec3(0.f);
    frag_color4 = vec3(0.f);
}
