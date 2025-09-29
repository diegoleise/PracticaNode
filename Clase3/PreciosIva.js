const precios = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
const precioConIva = precios.map(precio =>   precio * 0.21);
function cadaPrecioConIva(){
    precioConIva.forEach(precio => console.log(`El precio final es: ${precio}`))
}
cadaPrecioConIva();
