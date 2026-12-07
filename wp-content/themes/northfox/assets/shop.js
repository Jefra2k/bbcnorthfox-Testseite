// Karussell im Shop: Die Pfeile blättern die Reihe um vier Fünftel ihrer Breite.
document.querySelectorAll( '.shop--dhika' ).forEach( ( shop ) => {
	const list = shop.querySelector( 'ul' );
	shop.querySelectorAll( '.shop-arrow' ).forEach( ( arrow ) => {
		arrow.addEventListener( 'click', () => {
			list.scrollBy( { left: Number( arrow.value ) * list.clientWidth * 0.8, behavior: 'smooth' } );
		} );
	} );
} );
