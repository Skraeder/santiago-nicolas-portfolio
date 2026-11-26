/** Approximate WGS-84 reference coordinates for geographic visualization.
 * Airport coordinates are stable geographic reference points, NOT route-coverage evidence.
 * All simulations are explicitly illustrative: no route-level delay probabilities are loaded.
 */
export type Airport = {iata:string;city:string;name:string;lat:number;lon:number};
export const airports:Airport[]=[
 {iata:'ATL',city:'Atlanta',name:'Hartsfield–Jackson',lat:33.6407,lon:-84.4277},
 {iata:'DFW',city:'Dallas',name:'Dallas/Fort Worth',lat:32.8998,lon:-97.0403},
 {iata:'DEN',city:'Denver',name:'Denver International',lat:39.8561,lon:-104.6737},
 {iata:'ORD',city:'Chicago',name:'O’Hare',lat:41.9742,lon:-87.9073},
 {iata:'LAX',city:'Los Angeles',name:'Los Angeles International',lat:33.9416,lon:-118.4085},
 {iata:'JFK',city:'New York',name:'John F. Kennedy',lat:40.6413,lon:-73.7781},
 {iata:'SFO',city:'San Francisco',name:'San Francisco International',lat:37.6213,lon:-122.3790},
 {iata:'SEA',city:'Seattle',name:'Seattle–Tacoma',lat:47.4502,lon:-122.3088},
 {iata:'MIA',city:'Miami',name:'Miami International',lat:25.7954,lon:-80.2901},
 {iata:'BOS',city:'Boston',name:'Logan International',lat:42.3656,lon:-71.0096},
 {iata:'PHX',city:'Phoenix',name:'Sky Harbor',lat:33.4352,lon:-112.0101},
 {iata:'SAN',city:'San Diego',name:'San Diego International',lat:32.7336,lon:-117.1897},
 {iata:'AUS',city:'Austin',name:'Austin–Bergstrom',lat:30.1975,lon:-97.6664},
 {iata:'MSP',city:'Minneapolis',name:'Minneapolis–Saint Paul',lat:44.8848,lon:-93.2223},
 {iata:'DCA',city:'Washington',name:'Reagan National',lat:38.8512,lon:-77.0402},
 {iata:'CLT',city:'Charlotte',name:'Charlotte Douglas',lat:35.2144,lon:-80.9473},
 {iata:'TPA',city:'Tampa',name:'Tampa International',lat:27.9755,lon:-82.5332},
 {iata:'MDW',city:'Chicago',name:'Midway',lat:41.7868,lon:-87.7522},
 {iata:'SLC',city:'Salt Lake City',name:'Salt Lake City International',lat:40.7899,lon:-111.9791},
 {iata:'LGA',city:'New York',name:'LaGuardia',lat:40.7769,lon:-73.8740},
];
export const airportByCode=(code:string)=>airports.find(a=>a.iata===code);
export function projectAirport(a:Airport){return {x:55+(a.lon+126)/62*900,y:52+(51-a.lat)/28*400};}
