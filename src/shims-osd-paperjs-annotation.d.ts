declare module 'osd-paperjs-annotation' {
  /** Minimal typing until upstream ships .d.ts files. */
  export class AnnotationToolkit {
    constructor(viewer: unknown, opts?: Record<string, unknown>);
    registerWithConfigurationWidget(configurationWidget: ConfigurationWidget): void;
    getTool?(name: string): unknown;
    addTools?(toolNames?: string[]): void;
    destroy?(): void;
    close?(): void;
  }

  export class ScreenshotOverlay {
    constructor(viewer: unknown, opts?: Record<string, unknown>);
    destroy?(): void;
  }

  export class FieldOfViewOverlay {
    constructor(viewer: unknown, opts?: Record<string, unknown>);
    destroy?(): void;
  }

  export class MeasurementsOverlay {
    constructor(viewer: unknown, opts?: Record<string, unknown>);
    destroy?(): void;
  }

  export class WebglFeatureOverlay {
    constructor(viewer: unknown, opts?: Record<string, unknown>);
    destroy?(): void;
  }

  export class WebglHeatmapOverlay {
    constructor(viewer: unknown, opts?: Record<string, unknown>);
    destroy?(): void;
  }

  export class PaperOverlay {
    constructor(viewer: unknown, opts?: Record<string, unknown>);
    destroy?(): void;
  }

  export class RotationControlOverlay {
    constructor(viewer: unknown, opts?: Record<string, unknown>);
    destroy?(): void;
  }

  export const ANNOTATION_TOOLBAR_PERSIST_ID_PENCIL: string;
  export const ANNOTATION_TOOLBAR_PERSIST_ID_FILE: string;
  export const ANNOTATION_UI_SCOPE_CLASS: string;
  export const annotationUIStylesReady: Promise<void> | unknown;
  export function ensureAnnotationUIStyles(): void | Promise<void> | unknown;

  export class ConfigurationWidget {
    constructor(viewer: unknown, widgetOpts?: { storageKey?: string | null });
    viewer: unknown;
    addSection(label: string, element: HTMLElement): HTMLElement;
    removeSection(element: HTMLElement): void;
    register(overlay: unknown, opts?: Record<string, unknown>): void;
    unregister(overlay: unknown): void;
    open(): void;
    close(): void;
    destroy(): void;
    persistToolbarVisibilityEnabled(): boolean;
    getPersistedToolbarVisibility(overlayKey: string): boolean | undefined;
    setPersistedToolbarVisibility(overlayKey: string, visible: boolean): void;
    clearPersistedOverlayToolbarState(): void;
  }

  export function attachAnnotationToolkitConfigurationWidget(
    annotationToolkit: AnnotationToolkit,
    configurationWidget: ConfigurationWidget,
  ): HTMLElement | null;

  export function mppFromTiledImage(
    tiledImage: unknown,
  ): { x: number; y: number } | null;

  export function mppFromActiveViewerImage(
    viewer: unknown,
  ): { x: number; y: number } | null;

  export function applyRulerPhysicalScaleFromMpp(
    toolkit: AnnotationToolkit,
    mpp: { x: number; y: number } | null,
    options?: { unit?: 'mm' | 'um' },
  ): boolean;

  export interface ContextMenuItem {
    label: string;
    /** Required unless `disabled`. */
    onClick?: () => void;
    disabled?: boolean;
    danger?: boolean;
  }

  export interface ContextMenuContribution {
    /** Shown only when the menu has more than one group. */
    title?: string;
    details?: string;
    /** `object` (default) for something under the cursor; `place` for the location itself, listed last. */
    kind?: 'object' | 'place';
    items: ContextMenuItem[];
  }

  export type ContextMenuProvider = (location: {
    clientX: number;
    clientY: number;
    event: Event | null;
  }) => ContextMenuContribution | null | undefined;

  export interface OverlayPointerRouter {
    registerContextMenu(provider: ContextMenuProvider, opts?: { overlay?: unknown }): () => void;
    openContextMenu(location: { clientX: number; clientY: number; event?: Event | null }): boolean;
    dismissContextMenu(): void;
  }

  export function getOverlayPointerRouter(viewer: unknown): OverlayPointerRouter;

  export const OSDPaperjsAnnotation: Record<string, unknown>;
}
