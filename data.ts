export type Property = { id:string; slug:string; name:string; op:'venta'|'alquiler'; type:string; location:string; lat:number; lng:number; priceUSD:number; m2:number; beds:number; baths:number; parking:number; tag:string; photos:string[]; desc:string; status:'disponible'|'reservada'|'vendida'|'alquilada' };
const P = ['photo-1613490493576-7fde63acd811','photo-1600596542815-ffad4c1539a9','photo-1600585154340-be6161a56a0c','photo-1512917774080-9991f1c4c750','photo-1564013799919-ab600027ffc6','photo-1600607687939-ce8a6c25118c','photo-1600566753190-17f0baa2a6c3','photo-1582268611958-ebfd161ef9cf'];
const img = (i:number) => `https://images.unsplash.com/${P[i%P.length]}?auto=format&fit=crop&w=1400&q=75`;
// nombre, ubicación, lat, lng, tipo, operación, USD, m2, hab, baños, parqueos, etiqueta
const raw: [string,string,number,number,string,'venta'|'alquiler',number,number,number,number,number,string][] = [
['Villa Altos de Escazú','Escazú',9.9186,-84.1403,'Casa de lujo','venta',1850000,720,5,6,4,'Exclusiva'],
['Residencia Santa Ana Hills','Santa Ana',9.9328,-84.1818,'Casa de lujo','venta',1290000,540,4,5,3,'Nueva'],
['Casa Océano Uvita','Uvita',9.1633,-83.7339,'Frente al mar','venta',2400000,610,5,5,3,'Exclusiva'],
['Loft Dominical Jungle','Dominical',9.2546,-83.8631,'Apartamento','alquiler',3200,140,2,2,2,'Alquiler'],
['Penthouse Marina Jacó','Jacó',9.6141,-84.6288,'Apartamento','venta',780000,260,3,4,2,'Nueva'],
['Villa Tamarindo Sunset','Tamarindo',10.2993,-85.8371,'Alquiler vacacional','alquiler',950,320,4,4,2,'Alquiler'],
['Finca El Silencio','Pérez Zeledón',9.3739,-83.7040,'Finca','venta',690000,48000,3,3,5,'Venta'],
['Casa Manuel Antonio Reef','Manuel Antonio',9.3920,-84.1370,'Frente al mar','venta',1650000,480,4,5,3,'Exclusiva'],
['Terreno Mirador Escazú','Escazú',9.9050,-84.1500,'Terreno','venta',420000,2200,0,0,0,'Venta'],
['Apartamento Torre Santa Ana','Santa Ana',9.9390,-84.1750,'Apartamento','alquiler',2400,165,3,3,2,'Alquiler'],
['Local Comercial Plaza Jacó','Jacó',9.6200,-84.6300,'Local comercial','venta',540000,210,0,2,6,'Nueva'],
['Villa Playa Hermosa Tamarindo','Tamarindo',10.2800,-85.8300,'Casa de lujo','venta',1100000,430,4,4,3,'Venta']];
export const properties: Property[] = raw.map((r,i)=>({ id:String(i+1), slug:r[0].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/-$/,''), name:r[0], location:r[1], lat:r[2], lng:r[3], type:r[4], op:r[5], priceUSD:r[6], m2:r[7], beds:r[8], baths:r[9], parking:r[10], tag:r[11], photos:[img(i),img(i+1),img(i+2)], status:'disponible',
 desc:`${r[0]} es una propiedad ficticia de demostración en ${r[1]}, Costa Rica, con ${r[7]} m², acabados de primera y espacios pensados para disfrutar el entorno.` }));
export const CRC = Number(process.env.NEXT_PUBLIC_CRC_PER_USD || 520);
export const money = (usd:number, cur:'USD'|'CRC') => cur==='USD' ? `$${usd.toLocaleString('en-US')}` : `₡${Math.round(usd*CRC).toLocaleString('es-CR')}`;
