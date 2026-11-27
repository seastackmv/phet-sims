// Copyright 2026. Part of the adapted-from-phet modern theme; MIT licensed like the rest of sun.

/**
 * ModernButtonAppearanceStrategy is a value for ButtonNode options.buttonAppearanceStrategy, and the default for
 * RectangularButton and RoundButton in this repository. It draws a flat, solid button with a 1px outline and a slightly
 * darker 2-3px "edge" along the bottom. Hovering darkens the face a little; pressing darkens it further and compresses
 * the edge, so the button feels pressable without gradients.
 *
 * Works for any button background shape (rounded rectangles and circles): the face is the background shape squashed
 * vertically from the top, so the visible edge follows the outline of the button.
 */

import DerivedProperty from '../../../axon/js/DerivedProperty.js';
import type { TReadOnlyProperty } from '../../../axon/js/TReadOnlyProperty.js';
import Matrix3 from '../../../dot/js/Matrix3.js';
import type Shape from '../../../kite/js/Shape.js';
import Path from '../../../scenery/js/nodes/Path.js';
import Color from '../../../scenery/js/util/Color.js';
import type TPaint from '../../../scenery/js/util/TPaint.js';
import ModernTheme from '../ModernTheme.js';
import sun from '../sun.js';
import ButtonInteractionState from './ButtonInteractionState.js';
import type RadioButtonInteractionState from './RadioButtonInteractionState.js';
import { type TButtonAppearanceStrategyOptions } from './TButtonAppearanceStrategy.js';

type ButtonPalette = {
  up: Color;
  over: Color;
  down: Color;
  stroke: Color;
  edge: Color;
};

function darker( color: Color, amount: number ): Color {
  return Color.interpolateRGBA( color, new Color( 0, 0, 0, color.a ), amount );
}

/**
 * Derives the colors for every state from the base color.
 */
export function getModernButtonPalette( base: Color ): ButtonPalette {
  if ( base.a === 0 ) {
    return { up: base, over: base, down: base, stroke: base, edge: base };
  }
  if ( ModernTheme.isNearWhite( base ) ) {
    return {
      up: base,
      over: ModernTheme.SLATE_2,
      down: ModernTheme.SLATE_3,
      stroke: ModernTheme.BORDER,
      edge: ModernTheme.SLATE_8
    };
  }
  if ( base.equals( ModernTheme.ACCENT ) ) {
    return {
      up: ModernTheme.ACCENT,
      over: ModernTheme.ACCENT_HOVER,
      down: ModernTheme.ACCENT_PRESSED,
      stroke: ModernTheme.ACCENT_PRESSED,
      edge: ModernTheme.ACCENT_EDGE
    };
  }
  return {
    up: base,
    over: darker( base, 0.07 ),
    down: darker( base, 0.14 ),
    stroke: darker( base, 0.22 ),
    edge: darker( base, 0.32 )
  };
}

export default class ModernButtonAppearanceStrategy {

  public readonly maxLineWidth: number;

  private readonly disposeModernButtonAppearanceStrategy: () => void;

  /**
   * @param buttonBackground - the Node for the button's background, sans content
   * @param interactionStateProperty - interaction state, used to trigger updates
   * @param baseColorProperty - base color from which the other colors are derived
   * @param [providedOptions]
   */
  public constructor( buttonBackground: Path,
                      interactionStateProperty: TReadOnlyProperty<ButtonInteractionState | RadioButtonInteractionState>,
                      baseColorProperty: TReadOnlyProperty<Color>,
                      providedOptions?: TButtonAppearanceStrategyOptions ) {

    const paletteProperty = new DerivedProperty( [ baseColorProperty ], base => getModernButtonPalette( base ) );
    const edgeFillProperty = new DerivedProperty( [ paletteProperty ], palette => palette.edge );
    const upFillProperty = new DerivedProperty( [ paletteProperty ], palette => palette.up );
    const overFillProperty = new DerivedProperty( [ paletteProperty ], palette => palette.over );
    const downFillProperty = new DerivedProperty( [ paletteProperty ], palette => palette.down );
    const derivedStrokeProperty = new DerivedProperty( [ paletteProperty ], palette => palette.stroke );

    // An explicitly provided (non-black) stroke is respected, otherwise a stroke is derived from the base color.
    const providedStroke = providedOptions && providedOptions.stroke;
    const useProvidedStroke = !!providedStroke && !ModernTheme.isNearBlack( providedStroke );
    const stroke: TPaint = useProvidedStroke ? providedStroke : derivedStrokeProperty;
    const providedLineWidth = providedOptions && typeof providedOptions.lineWidth === 'number' ? providedOptions.lineWidth : 1;
    const lineWidth = useProvidedStroke ? providedLineWidth : Math.max( 1, providedLineWidth );

    // The background shows the outline and the darker bottom edge; the face sits on top of it.
    buttonBackground.fill = edgeFillProperty;
    buttonBackground.stroke = stroke;
    buttonBackground.lineWidth = lineWidth;
    this.maxLineWidth = buttonBackground.hasStroke() ? lineWidth : 0;

    const face = new Path( null, {
      stroke: stroke,
      lineWidth: lineWidth,
      pickable: false
    } );
    buttonBackground.addChild( face );

    let raisedShape: Shape | null = null;
    let pressedShape: Shape | null = null;

    const squash = ( edgeHeight: number ) => {
      const shape = buttonBackground.shape!;
      const bounds = shape.bounds;
      const k = ( bounds.height - edgeHeight ) / bounds.height;
      return shape.transformed( Matrix3.affine( 1, 0, 0, 0, k, bounds.minY * ( 1 - k ) ) );
    };

    const interactionStateListener = ( interactionState: ButtonInteractionState | RadioButtonInteractionState ) => {
      if ( interactionState === ButtonInteractionState.PRESSED ) {
        face.fill = downFillProperty;
        face.shape = pressedShape;
      }
      else if ( interactionState === ButtonInteractionState.OVER ) {
        face.fill = overFillProperty;
        face.shape = raisedShape;
      }
      else {
        face.fill = upFillProperty;
        face.shape = raisedShape;
      }
    };

    // Recompute the face shapes whenever the button is resized.
    const shapeListener = () => {
      const shape = buttonBackground.shape;
      if ( !shape || !shape.bounds.isFinite() || shape.bounds.height <= 0 ) {
        raisedShape = pressedShape = null;
      }
      else {
        const height = shape.bounds.height;
        const edgeHeight = Math.max( 1, Math.min( 3, Math.round( height * 0.08 ) ) );
        raisedShape = squash( edgeHeight );
        pressedShape = edgeHeight > 1 ? squash( 1 ) : shape;
      }
      interactionStateListener( interactionStateProperty.value );
    };
    buttonBackground.selfBoundsProperty.link( shapeListener );
    interactionStateProperty.link( interactionStateListener );

    this.disposeModernButtonAppearanceStrategy = () => {
      buttonBackground.selfBoundsProperty.unlink( shapeListener );
      if ( interactionStateProperty.hasListener( interactionStateListener ) ) {
        interactionStateProperty.unlink( interactionStateListener );
      }
      buttonBackground.removeChild( face );
      face.dispose();
      edgeFillProperty.dispose();
      upFillProperty.dispose();
      overFillProperty.dispose();
      downFillProperty.dispose();
      derivedStrokeProperty.dispose();
      paletteProperty.dispose();
    };
  }

  public dispose(): void {
    this.disposeModernButtonAppearanceStrategy();
  }
}

sun.register( 'ModernButtonAppearanceStrategy', ModernButtonAppearanceStrategy );
