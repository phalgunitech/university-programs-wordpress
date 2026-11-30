// Source entry for the optional @wordpress/scripts admin build.
import { createRoot } from '@wordpress/element';

export function mountProgramEditor( element, component ) {
	createRoot( element ).render( component );
}
