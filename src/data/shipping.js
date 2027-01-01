export const SHIPPING_CARRIERS = [
  {
    key: 'correo',
    name: 'Correo Argentino',
    icon: 'mail',
    logo: '/envios_logo_correo.webp',
    rules: [
      ['Tiempo de entrega', '3 a 6 días (según origen y destino)'],
      ['Encomienda', 'Correo Clásica'],
      ['Peso máximo', '25 kg'],
      ['Entrega', 'En domicilio'],
      ['Trazabilidad', 'Track & Trace'],
      ['Precio', 'Los verificás según peso en la web'],
    ],
  },
  {
    key: 'andreani',
    name: 'Andreani',
    icon: 'plus',
    logo: '/envios_logo_andreani.webp',
    rules: [
      ['Tiempo de entrega', 'Depende del método seleccionado'],
      ['Encomienda', 'Clásica, caja Andreani, bolsa Andreani'],
      ['Peso máximo', '35 kg'],
      ['Entrega', 'A sucursal, a domicilio, llega hoy, Acelerador oro 12'],
      ['Trazabilidad', 'Track & Trace'],
      ['Precio', 'Cotización al momento o en la web'],
    ],
  },
];

export const SHIPPING_NOTES = {
  heading: 'Envíos a todo el país',
  advancePayment: 'PAGOS POR ADELANTADO.',
  minimum: 'Solo compras mayores a $50.000',
  ticker: 'ENVÍOS A TODO EL PAÍS // SEGUIMIENTO ONLINE',
};

export default SHIPPING_CARRIERS;
