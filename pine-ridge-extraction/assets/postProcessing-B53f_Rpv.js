var y=Object.defineProperty;var w=(a,e,s)=>e in a?y(a,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):a[e]=s;var t=(a,e,s)=>w(a,typeof e!="symbol"?e+"":e,s);import{H as C,an as c,e as n,V as p}from"./three-Bfb1LRj4.js";import{E as S,R as M,$ as R,a as u,B as E,T as I,b as r,S as T,c as m,d as h,e as d}from"./postfx-Bsk5xv2Z.js";class F extends m{constructor(){const s=new n(new p(.5,.72)),o=new n(.28),i=new n(20);super("PineGodRaysEffect",`
      uniform vec2 uSunPos;
      uniform float uIntensity;
      uniform float uSamples;

      void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
        if (uIntensity <= 0.001) {
          outputColor = inputColor;
          return;
        }
        vec2 delta = (uv - uSunPos) * (0.72 / uSamples);
        vec2 sampleUv = uv;
        float accum = 0.0;
        float decay = 1.0;
        for (int i = 0; i < 24; i++) {
          if (float(i) >= uSamples) break;
          sampleUv -= delta;
          vec2 clamped = clamp(sampleUv, vec2(0.002), vec2(0.998));
          vec3 sc = texture2D(inputBuffer, clamped).rgb;
          float lum = dot(sc, vec3(0.2126, 0.7152, 0.0722));
          float skyMask = smoothstep(0.32, 0.92, lum);
          accum += skyMask * decay;
          decay *= 0.93;
        }
        accum /= uSamples;
        float edgeFade = smoothstep(1.35, 0.05, length(uv - uSunPos));
        vec3 rayCol = vec3(1.0, 0.94, 0.80) * accum * uIntensity * (0.42 + 0.58 * edgeFade);
        outputColor = vec4(inputColor.rgb + rayCol, inputColor.a);
      }
      `,{blendFunction:d.NORMAL,attributes:h.CONVOLUTION,uniforms:new Map([["uSunPos",s],["uIntensity",o],["uSamples",i]])});t(this,"uSunPos");t(this,"uIntensity");t(this,"uSamples");this.uSunPos=s,this.uIntensity=o,this.uSamples=i}}class B extends m{constructor(){const s=new n(new p(0,0)),o=new n(0);super("VelocityMotionBlurEffect",`
      uniform vec2 uVelocity;
      uniform float uRadial;

      void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
        vec2 dir = uVelocity + (uv - vec2(0.5)) * uRadial;
        float speed = length(dir);
        if (speed < 0.0005) {
          outputColor = inputColor;
          return;
        }
        vec2 stepVec = dir * 0.25;
        vec3 sum = inputColor.rgb * 0.28;
        sum += texture2D(inputBuffer, clamp(uv - stepVec * 1.0, vec2(0.002), vec2(0.998))).rgb * 0.22;
        sum += texture2D(inputBuffer, clamp(uv - stepVec * 2.0, vec2(0.002), vec2(0.998))).rgb * 0.16;
        sum += texture2D(inputBuffer, clamp(uv + stepVec * 1.0, vec2(0.002), vec2(0.998))).rgb * 0.20;
        sum += texture2D(inputBuffer, clamp(uv + stepVec * 2.0, vec2(0.002), vec2(0.998))).rgb * 0.14;
        outputColor = vec4(sum, inputColor.a);
      }
      `,{blendFunction:d.NORMAL,attributes:h.CONVOLUTION,uniforms:new Map([["uVelocity",s],["uRadial",o]])});t(this,"uVelocity");t(this,"uRadial");this.uVelocity=s,this.uRadial=o}}class V extends m{constructor(){const s=new n(1),o=new n(0),i=new n(0);super("PineColorGradeEffect",`
      uniform float uEnabled;
      uniform float uTime;
      uniform float uHitFlash;

      float prHash(vec2 p) {
        return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
      }

      void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
        vec3 col = inputColor.rgb;
        if (uEnabled > 0.5) {
          float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
          // Cool deep forest shadows, crisp warm sunlit highlights
          vec3 shadowTint = vec3(0.91, 0.96, 1.07);
          vec3 highTint   = vec3(1.05, 1.01, 0.95);
          col *= mix(shadowTint, highTint, smoothstep(0.08, 0.72, lum));
          // Restrained S-curve contrast & slight saturation polish
          col = clamp((col - 0.5) * 1.06 + 0.5, 0.0, 1.0);
          float l2 = dot(col, vec3(0.2126, 0.7152, 0.0722));
          col = mix(vec3(l2), col, 1.08);
          // Subtle cinematic vignette
          float vig = smoothstep(0.92, 0.28, length(uv - vec2(0.5)));
          col *= mix(0.76, 1.0, vig);
          // Fine animated film grain
          float g = (prHash(uv * vec2(1280.0, 720.0) + fract(uTime) * 31.0) - 0.5) * 0.024;
          col = clamp(col + g, 0.0, 1.0);
        }
        // Subtle directional damage edge tint
        if (uHitFlash > 0.01) {
          float edge = smoothstep(0.28, 0.85, length(uv - vec2(0.5)));
          col = mix(col, vec3(0.75, 0.08, 0.05), edge * uHitFlash * 0.52);
        }
        outputColor = vec4(col, inputColor.a);
      }
      `,{blendFunction:d.NORMAL,uniforms:new Map([["uEnabled",s],["uTime",o],["uHitFlash",i]])});t(this,"uEnabled");t(this,"uTime");t(this,"uHitFlash");this.uEnabled=s,this.uTime=o,this.uHitFlash=i}}class O{constructor(e,s,o){t(this,"sceneTarget");t(this,"composer");t(this,"n8aoPass");t(this,"godRays");t(this,"motionBlur");t(this,"bloom");t(this,"toneMapping");t(this,"grade");t(this,"smaa");t(this,"raysPass");t(this,"blurPass");t(this,"bloomPass");t(this,"gradePass");this.composer=new S(e,{frameBufferType:C,multisampling:0}),this.sceneTarget=this.composer.inputBuffer;const i=new M(s,o);this.composer.addPass(i),this.n8aoPass=new R(s,o),this.n8aoPass.autosetGamma=!1,this.n8aoPass.configuration.gammaCorrection=!1,this.n8aoPass.configuration.halfRes=!0,this.n8aoPass.configuration.aoRadius=1.65,this.n8aoPass.configuration.intensity=2.6,this.n8aoPass.configuration.distanceFalloff=1.25,this.n8aoPass.configuration.denoiseIterations=1,this.n8aoPass.setQualityMode("Low"),this.composer.addPass(this.n8aoPass),this.godRays=new F,this.raysPass=new u(o,this.godRays),this.composer.addPass(this.raysPass),this.motionBlur=new B,this.blurPass=new u(o,this.motionBlur),this.composer.addPass(this.blurPass),this.bloom=new E({mipmapBlur:!0,luminanceThreshold:1.18,luminanceSmoothing:.28,intensity:.24}),this.bloomPass=new u(o,this.bloom),this.composer.addPass(this.bloomPass),this.toneMapping=new I({mode:r.ACES_FILMIC}),this.grade=new V,this.gradePass=new u(o,this.toneMapping,this.grade),this.composer.addPass(this.gradePass),this.smaa=new T,this.composer.addPass(new u(o,this.smaa))}applyLayers(e,s){this.n8aoPass.enabled=e.ambientOcclusion,s==="medium"?(this.n8aoPass.configuration.halfRes=!0,this.n8aoPass.configuration.denoiseIterations=1,this.n8aoPass.setQualityMode("Low")):(this.n8aoPass.configuration.halfRes=!1,this.n8aoPass.configuration.denoiseIterations=2,this.n8aoPass.setQualityMode("Medium")),this.raysPass.enabled=e.volumetricLight,this.godRays.uSamples.value=s==="medium"?12:20,this.blurPass.enabled=e.motionBlur,this.bloomPass.enabled=e.colorGrade,this.bloom.blendMode.opacity.value=e.colorGrade?1:0,this.toneMapping.mode=e.colorGrade?r.ACES_FILMIC:r.LINEAR,this.grade.uEnabled.value=e.colorGrade?1:0}updateFrame(e,s,o,i,f,v,g,P,b){this.godRays.uSunPos.value.set(s,o),this.godRays.uIntensity.value=.28*i;const l=c.lerp(1,.08,P);this.motionBlur.uVelocity.value.set(c.clamp(f*l,-.045,.045),c.clamp(v*l,-.035,.035)),this.motionBlur.uRadial.value=g*l,this.grade.uTime.value=e,this.grade.uHitFlash.value=b}resize(e,s){this.composer.setSize(e,s,!1)}render(e){this.composer.render(e)}dispose(){this.composer.dispose()}}export{O as PostProcessingPipeline};
