// Derived from Cindy Pet 0.4.0 (cindy-official-plugins/cindy-pet, commit ceead535), Copyright 2026 X.D. Network Inc., Apache-2.0.
// Reformatted from the published bundle and modified for Little Lizard. See ../plugin/NOTICE.
var Zo = `#version 300 es
layout(location=0) in vec2 aPos; out vec2 vUv; void main(){ vUv=aPos*.5+.5; gl_Position=vec4(aPos,0.,1.); }`,
  Jo = `#version 300 es
precision highp float;
in vec2 vUv; out vec4 oColor;
uniform sampler2D uColor, uData; uniform vec2 uTexel; uniform float uRim, uLineWidth, uSs;
uniform vec3 uRimA, uRimB, uRimC, uLine; uniform vec2 uRimX;
float depth(vec2 p){ vec4 d = texture(uData,p); return d.a<.5 ? -999. : (d.r*255.+d.g)/255.*240.-120.; }
void main(){
  vec3 sum = vec3(0.); float a = 0., line = 0.;
  int n = int(uSs);
  for(int j=0;j<n;j++) for(int i=0;i<n;i++){
    vec2 p = vUv + (vec2(i,j) - .5*(uSs-1.))*uTexel;
    vec4 c = texture(uColor,p);
    sum += c.rgb*c.a; a += c.a;
    if(c.a>.5){
      // Draw the contour on the farther surface, next to whatever covers it.
      float here = depth(p), step_ = 0.; vec2 w = uTexel*uLineWidth;
      step_ = max(step_, depth(p+vec2(w.x,0.))-here); step_ = max(step_, depth(p-vec2(w.x,0.))-here);
      step_ = max(step_, depth(p+vec2(0.,w.y))-here); step_ = max(step_, depth(p-vec2(0.,w.y))-here);
      line += smoothstep(5.5,10.5,step_);
    }
  }
  float inv = 1./(uSs*uSs); a *= inv; line *= inv; sum *= inv;
  sum = mix(sum, uLine*a, line*.85);
  // Dilate per subsample, so the outer edge is as smooth as the fur's.
  float grown = a;
  if(a<.999){
    grown = 0.;
    for(int j=0;j<n;j++) for(int i=0;i<n;i++){
      vec2 p = vUv + (vec2(i,j) - .5*(uSs-1.))*uTexel;
      float hit = texture(uColor,p).a; vec2 o = vec2(uRim,0.);
      for(int k=0;k<20 && hit<.99;k++){
        hit = max(hit, max(texture(uColor,p+o*uTexel).a, texture(uColor,p+o*.5*uTexel).a));
        o = mat2(.95105652,.30901699,-.30901699,.95105652)*o; // a twentieth of a turn
      }
      grown += hit;
    }
    grown = max(a, grown*inv);
  }
  float g = clamp((vUv.x-uRimX.x)/(uRimX.y-uRimX.x),0.,1.);
  vec3 rim = g<.46 ? mix(uRimA,uRimB,g/.46) : mix(uRimB,uRimC,(g-.46)/.54);
  float r = grown*(1.-a);
  oColor = vec4(sum + rim*r, a + r);
}`,
  Qo = `#version 300 es
layout(location=0) in vec2 aPos; uniform vec4 uView, uSeg; uniform float uR; out vec2 vP;
void main(){ vec2 lo=min(uSeg.xy,uSeg.zw)-uR-1.5, hi=max(uSeg.xy,uSeg.zw)+uR+1.5; vP=mix(lo,hi,aPos*.5+.5);
  gl_Position=vec4(vP*uView.xy+uView.zw,0.,1.); }`,
  es = `#version 300 es
precision highp float; in vec2 vP; out vec4 oColor; uniform vec4 uSeg, uTint; uniform float uR, uSoft;
void main(){ vec2 a=vP-uSeg.xy, b=uSeg.zw-uSeg.xy; if(uSoft>0.) a.y*=uSoft; float h=clamp(dot(a,b)/max(dot(b,b),1e-4),0.,1.);
  float d=length(a-b*h)-uR; float c=uSoft>0.?pow(smoothstep(0.,-uR,d),1.2):clamp(.5-d/max(fwidth(d),1e-4),0.,1.);
  c*=uTint.a; oColor=vec4(uTint.rgb*c,c); }`;
function On(e, a = "") {
  let t = e.getContext("webgl2", { antialias: !1, depth: !1, powerPreference: "low-power" });
  if (!t) return null;
  let n = (h, v) => {
      let y = t.createProgram(),
        b = [
          [t.VERTEX_SHADER, h],
          [t.FRAGMENT_SHADER, v],
        ].map(([w, g]) => {
          let H = t.createShader(w);
          return (t.shaderSource(H, g), t.compileShader(H), t.attachShader(y, H), H);
        });
      if ((t.linkProgram(y), !t.getProgramParameter(y, t.LINK_STATUS) && !t.isContextLost()))
        throw new Error(
          "cat3d shader: " +
            [t.getProgramInfoLog(y), ...b.map((w) => t.getShaderInfoLog(w))].join(`
`),
        );
      b.forEach((w) => t.deleteShader(w));
      let L = {};
      for (let w = 0; w < t.getProgramParameter(y, t.ACTIVE_UNIFORMS); w++) {
        let { name: g, type: H } = t.getActiveUniform(y, w),
          A = t.getUniformLocation(y, g),
          J = { [t.FLOAT]: "1fv", [t.FLOAT_VEC2]: "2fv", [t.FLOAT_VEC3]: "3fv", [t.FLOAT_VEC4]: "4fv" }[H] ?? "1iv";
        L[g.replace("[0]", "")] = (_) => t[`uniform${J}`](A, _);
      }
      return (...w) => {
        t.useProgram(y);
        for (let g of w)
          for (let H in g) {
            let A = g[H];
            L[H](typeof A == "number" ? [A] : A);
          }
      };
    },
    r = n(
      Xo,
      $o.replace(
        `
`,
        `
` + a,
      ),
    ),
    o = n(Zo, Jo),
    i = n(Qo, es),
    l = t.createVertexArray(),
    f = t.createBuffer();
  (t.bindVertexArray(l),
    t.bindBuffer(t.ELEMENT_ARRAY_BUFFER, t.createBuffer()),
    t.bindBuffer(t.ARRAY_BUFFER, f),
    t.bufferData(t.ARRAY_BUFFER, MAX_VERTS * 11 * 4, t.DYNAMIC_DRAW));
  for (let [h, v, y] of [
    [0, 3, 0],
    [1, 3, 3],
    [2, 3, 6],
    [3, 2, 9],
  ])
    (t.enableVertexAttribArray(h), t.vertexAttribPointer(h, v, t.FLOAT, !1, 44, y * 4));
  let S = t.createVertexArray();
  (t.bindVertexArray(S),
    t.bindBuffer(t.ARRAY_BUFFER, t.createBuffer()),
    t.bufferData(t.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), t.STATIC_DRAW),
    t.enableVertexAttribArray(0),
    t.vertexAttribPointer(0, 2, t.FLOAT, !1, 0, 0));
  let B = t.createFramebuffer(),
    G = t.createRenderbuffer(),
    N = [t.LINEAR, t.NEAREST].map((h, v) => {
      let y = t.createTexture();
      (t.activeTexture(t.TEXTURE0 + v), t.bindTexture(t.TEXTURE_2D, y));
      for (let [b, L] of [
        [t.TEXTURE_MIN_FILTER, h],
        [t.TEXTURE_MAG_FILTER, h],
        [t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE],
        [t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE],
      ])
        t.texParameteri(t.TEXTURE_2D, b, L);
      return y;
    });
  (o({ uColor: 0, uData: 1 }), t.clearColor(0, 0, 0, 0), t.blendFunc(t.ONE, t.ONE_MINUS_SRC_ALPHA));
  let O = 0,
    we = 0,
    R = 0,
    Se = null,
    Re = null,
    xe = (h, v, y) => {
      (h === O && v === we && y === R) ||
        ((O = e.width = h),
        (we = e.height = v),
        (R = y),
        t.bindFramebuffer(t.FRAMEBUFFER, B),
        N.forEach((b, L) => {
          (t.activeTexture(t.TEXTURE0 + L),
            t.texImage2D(t.TEXTURE_2D, 0, t.RGBA8, h * R, v * R, 0, t.RGBA, t.UNSIGNED_BYTE, null),
            t.framebufferTexture2D(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0 + L, t.TEXTURE_2D, b, 0));
        }),
        t.bindRenderbuffer(t.RENDERBUFFER, G),
        t.renderbufferStorage(t.RENDERBUFFER, t.DEPTH_COMPONENT24, h * R, v * R),
        t.framebufferRenderbuffer(t.FRAMEBUFFER, t.DEPTH_ATTACHMENT, t.RENDERBUFFER, G),
        t.drawBuffers([t.COLOR_ATTACHMENT0, t.COLOR_ATTACHMENT1]));
    },
    m = (h, v, y, b, L, w) => {
      let g = 1 / 0,
        H = -1 / 0,
        A = 1 / 0,
        J = -1 / 0;
      for (let U = 0; U < v; U += 11) {
        let Y = h[U],
          I = h[U + 1] * Dn - h[U + 2] * Bn;
        (Y < g && (g = Y), Y > H && (H = Y), I < A && (A = I), I > J && (J = I));
      }
      let _ = Math.floor(b + g * y - w),
        re = Math.floor(L + A * y - w);
      return [_, re, Math.ceil(b + H * y + w) - _, Math.ceil(L + J * y + w) - re];
    };
  return {
    draw(h, v, y, b, L, w, g, H, A, J, _, re, U) {
      xe(w, g, H < 1.5 ? 3 : 2);
      let Y = { uView: [(2 * A) / w, (2 * A) / g, (2 * J) / w - 1, (2 * _) / g - 1] };
      (t.bindFramebuffer(t.FRAMEBUFFER, B),
        t.viewport(0, 0, w * R, g * R),
        t.disable(t.BLEND),
        t.enable(t.DEPTH_TEST),
        t.clear(t.COLOR_BUFFER_BIT | t.DEPTH_BUFFER_BIT),
        t.bindVertexArray(l),
        y !== Se && t.bufferData(t.ELEMENT_ARRAY_BUFFER, (Se = y), t.STATIC_DRAW),
        t.bindBuffer(t.ARRAY_BUFFER, f),
        t.bufferSubData(t.ARRAY_BUFFER, 0, h, 0, v * 11),
        b !== Re && ((Re = b), r(b.coat), o(b.edge)),
        r(Y, L),
        t.drawElements(t.TRIANGLES, y.length, t.UNSIGNED_SHORT, 0),
        t.bindFramebuffer(t.FRAMEBUFFER, null),
        t.viewport(0, 0, w, g),
        t.disable(t.DEPTH_TEST),
        t.enable(t.BLEND),
        t.clear(t.COLOR_BUFFER_BIT),
        t.bindVertexArray(S));
      let I = (oe) => {
        for (let de of oe) (i(Y, de), t.drawArrays(t.TRIANGLE_STRIP, 0, 4));
      };
      I(re);
      let K = Math.max(1.55 * A, 1.05);
      (o({
        uTexel: [1 / (w * R), 1 / (g * R)],
        uSs: R,
        uRim: K * R,
        uLineWidth: 1.15 * A * R,
        uRimX: [(J - 29 * A) / w, (J + 39 * A) / w],
      }),
        t.enable(t.SCISSOR_TEST),
        t.scissor(...m(h, v * 11, A, J, _, K + 2)),
        t.drawArrays(t.TRIANGLE_STRIP, 0, 4),
        t.disable(t.SCISSOR_TEST),
        I(U));
    },
    dispose() {
      t.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
