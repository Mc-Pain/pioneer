// Copyright © 2008-2026 Pioneer Developers. See AUTHORS.txt for details
// Licensed under the terms of the GPL v3. See licenses/GPL-3.txt

#include "attributes.glsl"

uniform sampler2D texture_albedo;
uniform sampler2D texture_specular;
uniform sampler2D texture_glow;
uniform sampler2D texture_normal;
uniform sampler2D texture_position;
uniform sampler2D texture_shadows;
uniform sampler2D texture_depth;

in vec2 v_texCoord0;

out vec4 frag_color;
out vec4 frag_color1;
out vec4 frag_color2;
out vec3 frag_color3;
out vec3 frag_color4;

void main(void)
{
    vec4 t_albedo = texture(texture_albedo, v_texCoord0);
    vec4 t_specular = texture(texture_specular, v_texCoord0);
    vec4 t_glow = texture(texture_glow, v_texCoord0);
    vec3 t_norm = texture(texture_normal, v_texCoord0).xyz;
    vec3 t_pos = texture(texture_position, v_texCoord0).xyz;
    float t_shad = texture(texture_shadows, v_texCoord0).r;

    frag_color = vec4(0.f, 0.f, 0.f, 1.f);
    frag_color.xyz += t_glow.xyz;
#if (NUM_LIGHTS > 0)
    for (int i = 0; i < NUM_LIGHTS; ++i) {
        vec3 lightPos = uLight[i].position.xyz;
        vec3 lightCol = uLight[i].diffuse.xyz;

        // diffuse
        frag_color.xyz += clamp(dot(normalize(lightPos + t_pos), t_norm), 0.0, 1.0) * lightCol * t_albedo.rgb * (1.f + t_shad);

        // specular
        float specGlow =
        clamp( // is this lisp?
            dot(
                normalize(lightPos),
                reflect(
                    normalize(t_pos),
                    t_norm)) * 2000.f - 1999.f,
            0.0,
            1.0);
        frag_color.xyz += specGlow * t_specular.xyz;
    }
#endif

    frag_color.rgb = texture(texture_shadows, v_texCoord0).rgb;
}
