// Copyright 2026. Part of the adapted-from-phet modern theme; MIT licensed like the rest of sun.

/**
 * Central palette and helpers for the "modern" look applied to the shared UI components (sun, scenery-phet, joist).
 *
 * The theme only restyles generic user-interface chrome (buttons, panels, checkboxes, sliders, the navigation bar).
 * Simulation-specific colors (charges, particles, wires, backgrounds, ...) are left untouched: the helpers below only
 * replace the library defaults (pure black outlines, the classic light-blue button color, the light-gray accordion box
 * fill), so any color a simulation chooses on purpose is kept.
 *
 * Palette: slate neutrals with a single teal accent.
 */

import { isTReadOnlyProperty } from '../../axon/js/TReadOnlyProperty.js';
import Color from '../../scenery/js/util/Color.js';
import type TPaint from '../../scenery/js/util/TPaint.js';
import sun from './sun.js';

// Neutrals (slate scale, light to dark)
const SLATE_1 = new Color( 252, 252, 253 ); // #fcfcfd
const SLATE_2 = new Color( 249, 249, 251 ); // #f9f9fb
const SLATE_3 = new Color( 240, 240, 243 ); // #f0f0f3
const SLATE_4 = new Color( 232, 232, 236 ); // #e8e8ec
const SLATE_6 = new Color( 224, 225, 230 ); // #e0e1e6
const SLATE_7 = new Color( 217, 217, 224 ); // #d9d9e0
const SLATE_8 = new Color( 205, 206, 214 ); // #cdced6
const SLATE_9 = new Color( 139, 141, 152 ); // #8b8d98
const SLATE_11 = new Color( 96, 100, 108 ); // #60646c
const SLATE_12 = new Color( 28, 32, 36 ); // #1c2024

// Accent (teal)
const ACCENT = new Color( 18, 165, 148 ); // #12a594
const ACCENT_HOVER = new Color( 13, 155, 138 ); // #0d9b8a
const ACCENT_PRESSED = new Color( 12, 140, 125 ); // #0c8c7d
const ACCENT_EDGE = new Color( 9, 116, 104 ); // #097468
const ACCENT_TINT = new Color( 224, 248, 243 ); // #e0f8f3

// The classic library defaults that the theme replaces
const CLASSIC_BUTTON_BLUE = new Color( 153, 206, 255 );

/**
 * Resolves a paint to a Color when possible (CSS string, Color, or a Property holding one of those).
 * Gradients, patterns and invalid strings resolve to null.
 */
function resolveColor( paint: TPaint | undefined ): Color | null {
  if ( paint === null || paint === undefined ) {
    return null;
  }
  if ( paint instanceof Color ) {
    return paint;
  }
  if ( typeof paint === 'string' ) {
    return Color.isCSSColorString( paint ) ? new Color( paint ) : null;
  }
  if ( isTReadOnlyProperty( paint ) ) {
    return resolveColor( paint.value as TPaint );
  }
  return null;
}

function sameRGB( a: Color, b: Color ): boolean {
  return a.r === b.r && a.g === b.g && a.b === b.b && a.a === b.a;
}

// True for opaque, unsaturated colors (black, grays, white)
function isNeutral( color: Color ): boolean {
  return color.a === 1 && Math.max( color.r, color.g, color.b ) - Math.min( color.r, color.g, color.b ) <= 12;
}

const ModernTheme = {

  SLATE_1: SLATE_1,
  SLATE_2: SLATE_2,
  SLATE_3: SLATE_3,
  SLATE_4: SLATE_4,
  SLATE_6: SLATE_6,
  SLATE_7: SLATE_7,
  SLATE_8: SLATE_8,
  SLATE_9: SLATE_9,
  SLATE_11: SLATE_11,
  SLATE_12: SLATE_12,

  ACCENT: ACCENT,
  ACCENT_HOVER: ACCENT_HOVER,
  ACCENT_PRESSED: ACCENT_PRESSED,
  ACCENT_EDGE: ACCENT_EDGE,
  ACCENT_TINT: ACCENT_TINT,

  // Semantic names
  SURFACE: Color.WHITE,
  SURFACE_SUBTLE: SLATE_2,
  BORDER: SLATE_7, // buttons, inputs
  PANEL_BORDER: SLATE_6, // panels, accordion boxes, list boxes
  CONTROL_BORDER: SLATE_9, // checkbox / radio outlines (>= 3:1 against white)
  TEXT: SLATE_12, // >= 15:1 against white
  TEXT_MUTED: SLATE_11, // >= 6:1 against white
  NAVIGATION_BAR_FILL: SLATE_1,

  // Shape
  BUTTON_CORNER_RADIUS: 8,
  PANEL_CORNER_RADIUS: 12,

  // Very soft shadow color used under panels
  SHADOW_COLOR: new Color( 16, 24, 40, 0.08 ),

  // Font stack used by PhetFont. No web font is loaded; the first installed family wins.
  FONT_FAMILY: 'Geist, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto',

  resolveColor: resolveColor,

  /**
   * True if the paint is an opaque, (near-)black color, i.e. the classic default outline color.
   */
  isNearBlack( paint: TPaint | undefined ): boolean {
    const color = resolveColor( paint );
    return !!color && color.a === 1 && Math.max( color.r, color.g, color.b ) <= 50;
  },

  /**
   * True if the paint is an opaque, (near-)white color.
   */
  isNearWhite( paint: TPaint | undefined ): boolean {
    const color = resolveColor( paint );
    return !!color && color.a === 1 && Math.min( color.r, color.g, color.b ) >= 236;
  },

  /**
   * True if the paint is the classic light-blue default button color.
   */
  isClassicButtonColor( paint: TPaint | undefined ): boolean {
    const color = resolveColor( paint );
    return !!color && sameRGB( color, CLASSIC_BUTTON_BLUE );
  },

  /**
   * True if the paint is an opaque black or mid/dark gray, i.e. one of the classic default outline colors.
   */
  isNeutralOutline( paint: TPaint | undefined ): boolean {
    const color = resolveColor( paint );
    return !!color && isNeutral( color ) && color.r <= 200;
  },

  /**
   * Outline for panels and boxes: black or gray outlines become a light slate hairline; colored outlines are kept.
   * Light outlines (e.g. white strokes on dark backgrounds) are kept too.
   */
  panelStroke<T extends TPaint | undefined>( paint: T ): T | Color {
    return ModernTheme.isNeutralOutline( paint ) ? SLATE_6 : paint;
  },

  /**
   * Fill for panels and boxes: light-gray fills (such as the classic accordion box gray) become a very light slate;
   * white and colored fills are kept.
   */
  panelFill<T extends TPaint | undefined>( paint: T ): T | Color {
    const color = resolveColor( paint );
    return color && isNeutral( color ) && color.r >= 215 && color.r < 250 ? SLATE_2 : paint;
  },

  /**
   * Outline for small controls (checkbox boxes, radio circles): black becomes slate.
   */
  controlStroke<T extends TPaint | undefined>( paint: T ): T | Color {
    return ModernTheme.isNearBlack( paint ) ? SLATE_9 : paint;
  },

  /**
   * Corner radius for panels and boxes: small radii grow toward PANEL_CORNER_RADIUS, limited by the margins so that
   * content never pokes out of the rounded corners. Square corners (0) and larger radii are kept.
   */
  panelCornerRadius( cornerRadius: number, xMargin: number, yMargin: number ): number {
    if ( cornerRadius <= 0 || cornerRadius >= ModernTheme.PANEL_CORNER_RADIUS ) {
      return cornerRadius;
    }
    return Math.min( ModernTheme.PANEL_CORNER_RADIUS, Math.max( cornerRadius, 2 * Math.min( xMargin, yMargin ) + 2 ) );
  },

  /**
   * Base color for push buttons: the classic light blue becomes a neutral white button; other colors are kept.
   */
  buttonBaseColor<T extends TPaint | undefined>( paint: T ): T | Color {
    return ModernTheme.isClassicButtonColor( paint ) ? Color.WHITE : paint;
  }
};

sun.register( 'ModernTheme', ModernTheme );

export default ModernTheme;
