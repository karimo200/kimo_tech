export interface SketchfabNode {
  instanceID: number;
  name?: string;
  type?: string;
  localMatrix?: number[];
  worldMatrix?: number[];
  children?: SketchfabNode[];
}

export interface SketchfabMaterialChannel {
  enable?: boolean;
  factor?: number;
  color?: [number, number, number];
  texture?: unknown;
}

export interface SketchfabMaterial {
  id?: string;
  name?: string;
  channels?: {
    EmitColor?: SketchfabMaterialChannel;
    [key: string]: SketchfabMaterialChannel | undefined;
  };
}

export interface SketchfabApi {
  start: () => void;
  addEventListener: (event: string, cb: () => void) => void;
  setBackground: (options: { color?: [number, number, number]; transparent?: boolean }) => void;
  getCameraLookAt: (
    cb: (
      err: unknown,
      camera: { position: [number, number, number]; target: [number, number, number] }
    ) => void
  ) => void;
  setCameraLookAt: (
    position: [number, number, number],
    target: [number, number, number],
    duration?: number
  ) => void;
  getNodeMap: (cb: (err: unknown, nodes: Record<string, SketchfabNode>) => void) => void;
  translate: (
    instanceID: number,
    position: [number, number, number],
    options?: { duration?: number }
  ) => void;
  getMaterialList: (cb: (err: unknown, materials: SketchfabMaterial[]) => void) => void;
  setMaterial: (material: SketchfabMaterial, cb?: () => void) => void;
}

export interface SketchfabConstructor {
  new (iframe: HTMLIFrameElement): {
    init: (
      uid: string,
      options: {
        autostart?: number;
        preload?: number;
        transparent?: number;
        ui_infos?: number;
        ui_controls?: number;
        ui_stop?: number;
        ui_watermark?: number;
        ui_hint?: number;
        ui_help?: number;
        ui_settings?: number;
        ui_vr?: number;
        ui_fullscreen?: number;
        ui_annotations?: number;
        ui_ar?: number;
        ui_fadeout?: number;
        scrollwheel?: number;
        double_click?: number;
        camera?: number;
        success: (api: SketchfabApi) => void;
        error: () => void;
      }
    ) => void;
  };
}

declare global {
  interface Window {
    Sketchfab?: SketchfabConstructor;
  }
}

const VIEWER_SCRIPT_URL = 'https://static.sketchfab.com/api/sketchfab-viewer-1.12.1.js';
let scriptPromise: Promise<SketchfabConstructor> | null = null;

export function loadSketchfabScript(): Promise<SketchfabConstructor> {
  if (window.Sketchfab) {
    return Promise.resolve(window.Sketchfab);
  }
  if (scriptPromise) {
    return scriptPromise;
  }

  scriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${VIEWER_SCRIPT_URL}"]`
    );
    if (existing) {
      existing.addEventListener('load', () => {
        if (window.Sketchfab) resolve(window.Sketchfab);
        else reject(new Error('Sketchfab script unavailable'));
      });
      existing.addEventListener('error', (err) => {
        scriptPromise = null;
        reject(err);
      });
      return;
    }

    const script = document.createElement('script');
    script.src = VIEWER_SCRIPT_URL;
    script.async = true;
    script.onload = () => {
      if (window.Sketchfab) resolve(window.Sketchfab);
      else reject(new Error('Sketchfab constructor missing'));
    };
    script.onerror = (err) => {
      scriptPromise = null;
      reject(err);
    };
    document.head.appendChild(script);
  });

  return scriptPromise;
}
