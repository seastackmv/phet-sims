// Copyright 2015-2025, University of Colorado Boulder

/**
 * Provides colors for Joist elements.
 *
 * @author Sam Reid (PhET Interactive Simulations)
 */

import DerivedProperty from '../../axon/js/DerivedProperty.js';
import Property from '../../axon/js/Property.js';
import type { TReadOnlyProperty } from '../../axon/js/TReadOnlyProperty.js';
import Color from '../../scenery/js/util/Color.js';
import ModernTheme from '../../sun/js/ModernTheme.js';
import joist from './joist.js';

class LookAndFeel {

  // Background color for the currently selected screen, which will be set on the Display as its backgroundColor
  public readonly backgroundColorProperty: Property<Color>;

  // (joist-internal) True if the navigation bar background is black
  public readonly navigationBarDarkProperty: TReadOnlyProperty<boolean>;

  // (joist-internal) - Navigation bar background fill
  public readonly navigationBarFillProperty: TReadOnlyProperty<Color>;

  // (joist-internal) - Navigation bar text fill
  public readonly navigationBarTextFillProperty: TReadOnlyProperty<Color>;

  public constructor() {

    this.backgroundColorProperty = new Property<Color>( Color.BLACK );

    this.navigationBarDarkProperty = new DerivedProperty( [ this.backgroundColorProperty ],
      backgroundColor => backgroundColor.equals( Color.BLACK )
    );

    // Modern theme: the navigation bar is always light (it used to be black, or white for sims with a black
    // background). Code elsewhere checks for a black fill to decide on white icons, so dark icons are used here.
    this.navigationBarFillProperty = new DerivedProperty( [ this.navigationBarDarkProperty ],
      backgroundDark => ModernTheme.NAVIGATION_BAR_FILL
    );

    this.navigationBarTextFillProperty = new DerivedProperty( [ this.navigationBarFillProperty ],
      navigationBarFill => navigationBarFill.equals( Color.BLACK ) ? Color.WHITE : ModernTheme.TEXT
    );
  }

  public reset(): void {
    this.backgroundColorProperty.reset();
  }
}

joist.register( 'LookAndFeel', LookAndFeel );
export default LookAndFeel;