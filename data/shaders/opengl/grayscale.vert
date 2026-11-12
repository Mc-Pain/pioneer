// Copyright © 2008-2026 Pioneer Developers. See AUTHORS.txt for details
// Licensed under the terms of the GPL v3. See licenses/GPL-3.txt

#include "attributes.glsl"

out vec2 v_texCoord0;

void main(void)
{
	gl_Position = uViewProjectionMatrix * vec4(a_vertex.xy, 0.0, 1.0);
	v_texCoord0 = a_uv0.xy;
}
