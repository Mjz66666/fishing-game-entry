export const SPECIES={
'Glassfin':{color:'#bce6d3',dark:'#4d928e',shape:1,base:22,value:7},
'Copper Bream':{color:'#d99560',dark:'#874e43',shape:0,base:30,value:9},
'Reed Pike':{color:'#a9b66f',dark:'#435d51',shape:2,base:48,value:15},
'Moonperch':{color:'#b7a8d4',dark:'#655c89',shape:0,base:27,value:12},
'Silver Eel':{color:'#c3d4d4',dark:'#597780',shape:3,base:55,value:18}};
export function fishValue(name,weight){return Math.round(SPECIES[name].value*weight)}
