import { Component } from 'react';
import { createRoot } from 'react-dom/client';
import { GodRays } from '@paper-design/shaders-react';

class ShaderFallback extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

// Adapted from the MIT-licensed shaderscn God Rays Hero registry component.
const mount = document.querySelector('[data-hero-shader]');
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (mount) {
  let root;
  let timer;

  const stop = () => {
    clearTimeout(timer);
    root?.unmount();
    root = undefined;
  };

  const play = () => {
    stop();
    if (motion.matches || document.hidden) return;

    const probe = document.createElement('canvas').getContext('webgl2');
    if (!probe) return;
    probe.getExtension('WEBGL_lose_context')?.loseContext();

    root = createRoot(mount);

    const draw = (speed) =>
      root.render(
        <ShaderFallback>
          <GodRays
            className="shader-canvas"
            colorBack="#131722"
            colorBloom="#a04813"
            colors={['#33221c', '#ba4f14', '#ff9b24', '#ffd28c']}
            offsetX={0.25}
            offsetY={-0.62}
            density={0.34}
            spotty={0.24}
            midIntensity={0.36}
            midSize={0.22}
            intensity={0.75}
            bloom={0.32}
            speed={speed}
            minPixelRatio={1}
            maxPixelCount={480000}
          />
        </ShaderFallback>
      );

    draw(0.45);
    timer = setTimeout(() => draw(0), 4800);
  };

  play();
  motion.addEventListener('change', play);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
  });
}
