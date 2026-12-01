// Copyright © 2008-2026 Pioneer Developers. See AUTHORS.txt for details
// Licensed under the terms of the GPL v3. See licenses/GPL-3.txt

#ifndef _DUMMY_RENDERTARGET_H
#define _DUMMY_RENDERTARGET_H

#include "graphics/RenderTarget.h"

namespace Graphics {

	class RendererDummy;

	namespace Dummy {

		class RenderTarget : public Graphics::RenderTarget {
		public:
			virtual Texture *GetColorTexture(const Uint32 index = 0) const { return m_colorTexture[index].Get(); }
			virtual Texture *GetDepthTexture() const { return m_depthTexture.Get(); }
			void SetCubeFaceTexture(const Uint32 face, Texture *t) final { m_colorTexture[0].Reset(t); }
			virtual void SetColorTexture(Texture *t, const Uint32 index = 0) { m_colorTexture[index].Reset(t); }
			virtual void SetDepthTexture(Texture *t) { m_depthTexture.Reset(t); }

		protected:
			friend class Graphics::RendererDummy;
			RenderTarget(const RenderTargetDesc &d) :
				Graphics::RenderTarget(d) {}

		private:
			RefCountedPtr<Texture> m_colorTexture[16];
			RefCountedPtr<Texture> m_depthTexture;
		};

	} // namespace Dummy

} // namespace Graphics

#endif
