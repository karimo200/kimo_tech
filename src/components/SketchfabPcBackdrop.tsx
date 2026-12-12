import React, { useEffect, useRef, useState } from 'react';
import {
  loadSketchfabScript,
  SketchfabApi,
  SketchfabConstructor,
  SketchfabMaterial,
} from '../utils/sketchfabLoader';

interface SketchfabPcBackdropProps {
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

const MODEL_UID = '1a24273417534f69afa0f7c62b643ffc';

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

interface DetachablePart {
  instanceID: number;
  basePos: [number, number, number];
  offset: [number, number, number];
}

interface GlowMaterialTarget {
  material: SketchfabMaterial;
  stage: 'fans' | 'gpu' | 'ram' | 'case';
  maxFactor: number;
  lastSentFactor: number;
}

export const SketchfabPcBackdrop: React.FC<SketchfabPcBackdropProps> = ({
  progressRef,
  reducedMotion,
}) => {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [viewerReady, setViewerReady] = useState(false);

  const reducedMotionRef = useRef(reducedMotion);
  reducedMotionRef.current = reducedMotion;

  useEffect(() => {
    let cancelled = false;
    let rafId = 0;
    let onResizeRef: (() => void) | null = null;

    const initViewer = async () => {
      const iframe = iframeRef.current;
      if (!iframe) return;

      let SketchfabCtor: SketchfabConstructor;
      try {
        SketchfabCtor = await loadSketchfabScript();
      } catch {
        return;
      }
      if (cancelled || !iframeRef.current) return;

      const client = new SketchfabCtor(iframeRef.current);
      client.init(MODEL_UID, {
        autostart: 1,
        preload: 1,
        transparent: 1,
        ui_infos: 0,
        ui_controls: 0,
        ui_stop: 0,
        ui_watermark: 0,
        ui_hint: 0,
        ui_help: 0,
        ui_settings: 0,
        ui_vr: 0,
        ui_fullscreen: 0,
        ui_annotations: 0,
        ui_ar: 0,
        ui_fadeout: 0,
        scrollwheel: 0,
        double_click: 0,
        camera: 0,
        success: (api: SketchfabApi) => {
          api.start();
          api.addEventListener('viewerready', () => {
            if (cancelled) return;
            setViewerReady(true);

            // Match kit pc's clean light studio background
            api.setBackground({ color: [0.957, 0.969, 0.984] });

            let baseTarget: [number, number, number] = [0, 0, 0];
            let baseRadius = 3;
            let baseElevation = 0.25;
            let initialYaw = -0.6;
            let smoothYaw = -0.6;
            let lastSentYaw = -999;
            let cameraInitialized = false;

            onResizeRef = () => {
              lastSentYaw = -999;
            };
            window.addEventListener('resize', onResizeRef);

            api.getCameraLookAt((err, cam) => {
              if (cancelled || err || !cam) return;
              const dx = cam.position[0] - cam.target[0];
              const dy = cam.position[1] - cam.target[1];
              const dz = cam.position[2] - cam.target[2];
              const rawDist = Math.max(0.5, Math.hypot(dx, dy, dz));
              // Slight downward camera target offset centers the full PC higher above bottom clip area
              baseTarget = [cam.target[0], cam.target[1] - rawDist * 0.06, cam.target[2]];
              baseRadius = rawDist * 0.94;
              baseElevation = Math.asin(Math.max(-0.8, Math.min(0.8, dy / rawDist)));
              initialYaw = Math.atan2(dx, dz);
              smoothYaw = initialYaw;
              cameraInitialized = true;
            });

            // Collect detachable component groups from the Sketchfab scene graph
            const detachableParts: DetachablePart[] = [];
            api.getNodeMap((err, nodeMap) => {
              if (cancelled || err || !nodeMap) return;
              const seenIds = new Set<number>();

              Object.values(nodeMap).forEach((node) => {
                if (!node || !node.name || seenIds.has(node.instanceID)) return;
                if (node.type !== 'MatrixTransform' && node.type !== 'Group') return;
                const name = node.name.toLowerCase();
                const m = node.localMatrix;
                if (!m || m.length < 16) return;

                let offset: [number, number, number] | null = null;
                if (/glass|side.?panel|window|acrylic/.test(name)) {
                  offset = [0.22, 0.04, 0.55];
                } else if (/fan|aio|cooler|deepcool|radiator|pump|water/.test(name)) {
                  offset = [0.1, 0.35, 0.14];
                } else if (/gpu|rtx|vga|graphics|2060/.test(name)) {
                  offset = [0.12, -0.06, 0.42];
                } else if (/ram|trident|gskill|memory|dimm/.test(name)) {
                  offset = [0.3, 0.08, 0.24];
                } else if (/psu|corsair|power|hdd|wd|drive|ssd/.test(name)) {
                  offset = [-0.12, -0.18, 0.32];
                }

                if (offset) {
                  seenIds.add(node.instanceID);
                  detachableParts.push({
                    instanceID: node.instanceID,
                    basePos: [m[12], m[13], m[14]],
                    offset,
                  });
                }
              });
            });

            // Collect glow materials for sequential scroll lighting
            const glowTargets: GlowMaterialTarget[] = [];
            api.getMaterialList((err, materials) => {
              if (cancelled || err || !materials) return;
              materials.forEach((mat) => {
                const emit = mat.channels?.EmitColor;
                if (!emit) return;
                const name = (mat.name || '').toLowerCase();
                const hasExistingGlow = Boolean(
                  emit.enable && ((emit.factor ?? 0) > 0 || emit.texture)
                );
                const matchesStage =
                  /fan|aio|cooler|pump|deepcool|gpu|rtx|ram|trident|rgb|led|rog|light|glow|strip/.test(
                    name
                  );

                if (!hasExistingGlow && !matchesStage) return;

                let stage: GlowMaterialTarget['stage'] = 'case';
                if (/fan|aio|cooler|pump|deepcool/.test(name)) stage = 'fans';
                else if (/gpu|rtx|card|vga/.test(name)) stage = 'gpu';
                else if (/ram|trident|gskill|memory/.test(name)) stage = 'ram';

                const maxFactor = Math.max(1.2, emit.factor ?? 1.5);
                emit.enable = true;
                emit.factor = 0;
                api.setMaterial(mat);

                glowTargets.push({
                  material: mat,
                  stage,
                  maxFactor,
                  lastSentFactor: 0,
                });
              });
            });

            let lastTime = performance.now();
            let lastRpcTime = 0;
            let smoothDetach = 0;
            let lastSentDetach = -1;

            const loop = (now: number) => {
              if (cancelled) return;
              const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
              lastTime = now;

              const progress = clamp01(progressRef.current);
              const isReduced = reducedMotionRef.current;

              // Scroll-only camera orbit (stops completely when scroll pauses, reverses scrolling up)
              const targetYaw = initialYaw + (isReduced ? 0 : progress * Math.PI * 2.0);
              smoothYaw += (targetYaw - smoothYaw) * Math.min(1, dt * 9);

              if (now - lastRpcTime >= 32) {
                lastRpcTime = now;

                if (cameraInitialized && Math.abs(smoothYaw - lastSentYaw) > 0.0015) {
                  lastSentYaw = smoothYaw;
                  const desktopShift =
                    window.innerWidth >= 1024 ? -0.34 * baseRadius * (1 - progress * 0.45) : 0;
                  const horizDist = baseRadius * Math.cos(baseElevation);
                  const camX = baseTarget[0] + desktopShift + horizDist * Math.sin(smoothYaw);
                  const camY = baseTarget[1] + baseRadius * Math.sin(baseElevation);
                  const camZ = baseTarget[2] + horizDist * Math.cos(smoothYaw);
                  const targetX = baseTarget[0] + desktopShift;

                  api.setCameraLookAt(
                    [camX, camY, camZ],
                    [targetX, baseTarget[1], baseTarget[2]],
                    0
                  );
                }

                // Detach parts outward on scroll
                const targetDetach = smoothstep(0.02, 0.58, progress);
                smoothDetach += (targetDetach - smoothDetach) * Math.min(1, dt * 8);
                if (
                  detachableParts.length > 0 &&
                  Math.abs(smoothDetach - lastSentDetach) > 0.006
                ) {
                  lastSentDetach = smoothDetach;
                  for (let i = 0; i < detachableParts.length; i++) {
                    const part = detachableParts[i];
                    api.translate(
                      part.instanceID,
                      [
                        part.basePos[0] + part.offset[0] * smoothDetach,
                        part.basePos[1] + part.offset[1] * smoothDetach,
                        part.basePos[2] + part.offset[2] * smoothDetach,
                      ],
                      { duration: 0 }
                    );
                  }
                }

                // Sequential lighting: Fans -> GPU -> RAM -> Case
                const stagePowers = {
                  fans: smoothstep(0.05, 0.28, progress),
                  gpu: smoothstep(0.24, 0.5, progress),
                  ram: smoothstep(0.45, 0.72, progress),
                  case: smoothstep(0.66, 0.92, progress),
                };

                for (let i = 0; i < glowTargets.length; i++) {
                  const target = glowTargets[i];
                  const nextFactor = stagePowers[target.stage] * target.maxFactor;
                  if (Math.abs(nextFactor - target.lastSentFactor) > 0.04) {
                    target.lastSentFactor = nextFactor;
                    if (target.material.channels?.EmitColor) {
                      target.material.channels.EmitColor.factor = nextFactor;
                      api.setMaterial(target.material);
                    }
                  }
                }
              }

              rafId = window.requestAnimationFrame(loop);
            };

            rafId = window.requestAnimationFrame(loop);
          });
        },
        error: () => {
          if (!cancelled) {
            setViewerReady(false);
          }
        },
      });
    };

    initViewer();

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      if (onResizeRef) {
        window.removeEventListener('resize', onResizeRef);
      }
    };
  }, [progressRef]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden bg-[#F4F7FB]"
    >
      {/* Oversized vertical frame clips Sketchfab's bottom "click & hold to rotate" overlay cleanly out of view */}
      <iframe
        ref={iframeRef}
        title="Custom Gaming PC by Yolala3D | Y3D"
        src="about:blank"
        allow="autoplay; fullscreen; xr-spatial-tracking"
        className={`pointer-events-none absolute -top-[10vh] left-0 h-[128vh] w-full border-0 transition-opacity duration-500 ${
          viewerReady ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
