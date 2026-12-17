// Copyright © 2008-2026 Pioneer Developers. See AUTHORS.txt for details
// Licensed under the terms of the GPL v3. See licenses/GPL-3.txt

#include "attributes.glsl"
#include "lib.glsl"
#include "basesphere_uniforms.glsl"
#include "rayleigh-lib.glsl"

uniform int NumShadows;
uniform sampler2D densityLUT;
uniform sampler2D scatterLUT;

out vec3 varyingEyepos;
out vec3 varyingNormal;

out vec4 vertexColor;
out vec4 vertexSpec;
out vec4 vertexGlow;
out vec3 vertexNorm;
out vec3 vertexPos;

out vec2 texCoord0;
out float dist;

void main(void)
{
	gl_Position = matrixTransform();
	vertexColor = a_color;
	varyingEyepos = vec3(uViewMatrix * a_vertex);
	varyingNormal = normalize(normalMatrix() * a_normal);

	texCoord0 = a_uv0.xy;
	dist = length(varyingEyepos);

	vec3 terrainSpec = vec3(0.f);
	vec3 terrainGlow = vec3(0.f);

	// add lava glow
#ifdef TERRAIN_WITH_LAVA
	if ( vertexColor.r > 0.4 && vertexColor.g < 0.2 && vertexColor.b < 0.4 ) {
		terrainGlow.xyz = 3.0 * vertexColor.xyz * (vertexColor.r + vertexColor.g + vertexColor.b);
	} else {
		terrainGlow.xyz = material.emission.xyz;
	}
#endif // TERRAIN_WITH_LAVA

	vertexSpec = vec4(terrainSpec, 1.f);
	vertexGlow = vec4(terrainGlow, 1.f);
	vertexNorm = normalize(normalMatrix() * a_normal);
	vertexPos = vec3(uViewMatrix * a_vertex);
}
