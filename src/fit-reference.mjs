// Limited numerical reference, independently organized from matching public values.
// Columns: inclusive upper size mm, widths IT6–IT9 µm, g6 upper, k6 lower, p6 lower.
export const bands=[[3,6,10,14,25,-2,0,6],[6,8,12,18,30,-4,1,12],[10,9,15,22,36,-5,1,15],[18,11,18,27,43,-6,1,18],[30,13,21,33,52,-7,2,22],[50,16,25,39,62,-9,2,26],[80,19,30,46,74,-10,2,32],[120,22,35,54,87,-12,3,37],[180,25,40,63,100,-14,3,43],[250,29,46,72,115,-15,4,50],[315,32,52,81,130,-17,4,56],[400,36,57,89,140,-18,4,62],[500,40,63,97,155,-20,5,68]];
export const holeClasses=['H6','H7','H8','H9'];
export const shaftClasses=['h6','h7','h8','h9','g6','k6','p6','f7','js6','m6','n6'];
// Additional common shaft deviations: f7 upper, m6 lower, n6 lower (µm). js6 is symmetric about zero.
const extra=[[-6,2,4],[-10,4,8],[-13,6,10],[-16,7,12],[-20,8,15],[-25,9,17],[-30,11,20],[-36,13,23],[-43,15,27],[-50,17,31],[-56,20,34],[-62,21,37],[-68,23,40]];
export const references=['https://shopmath.org/charts/iso-tolerances','https://calibr.pro/tables/iso-tolerance-chart/','https://normtorial.com/iso-286-fits/'];
export function fitLookup(size,hole,shaft){
 if(typeof size!=='number'||!Number.isFinite(size)||size<=0||size>500||!holeClasses.includes(hole)||!shaftClasses.includes(shaft))throw Error('Supported scope: positive nominal size up to 500 mm, H6–H9 and h6–h9/f7/g6/js6/k6/m6/n6/p6.');
 const i=bands.findIndex(b=>size<=b[0]),b=bands[i],w=b[Number(hole[1])-5],sw=b[Number(shaft.at(-1))-5];
 let sl,su;switch(shaft[0]){case 'h':sl=-sw;su=0;break;case 'g':su=b[5];sl=su-sw;break;case 'k':sl=b[6];su=sl+sw;break;case 'p':sl=b[7];su=sl+sw;break;case 'f':su=extra[i][0];sl=su-sw;break;case 'j':sl=-sw/2;su=sw/2;break;case 'm':sl=extra[i][1];su=sl+sw;break;case 'n':sl=extra[i][2];su=sl+sw;break;}
 if(size+sl/1000<=0)throw Error('Calculated shaft limit is not positive; check applicability of this nominal size.');
 const min=su===0?0:-su,max=w-sl;return {lowerBand:i?bands[i-1][0]:0,upperBand:b[0],hole,shaft,holeDeviations:[0,w],shaftDeviations:[sl,su],holeLimits:[size,size+w/1000],shaftLimits:[size+sl/1000,size+su/1000],clearance:[min,max],type:min===0&&max===0?'Line-to-line':min>=0?'Clearance (zero boundary included)':max<=0?'Interference (zero boundary included)':'Transition'};
}
