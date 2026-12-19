// Copyright © 2008-2026 Pioneer Developers. See AUTHORS.txt for details
// Licensed under the terms of the GPL v3. See licenses/GPL-3.txt

#include "attributes.glsl"
#include "lib.glsl"

uniform sampler2D texture_linear;
uniform int mipmaps;

in vec2 v_texCoord0;
in float exposure;

out vec4 frag_color;

void main(void)
{
    vec4 color_linear = texture(texture_linear, v_texCoord0);
    vec3 color_srgb = toSRGB(1 - exp(-color_linear.rgb * exposure));

    frag_color = vec4(color_srgb, 1.f);
}
