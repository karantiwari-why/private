export type Character = { kind:string; style:string; hair:string; color:string; outfit:string; accessory:string; expression:string };
export type Dialogue = { id:string; speaker:"left"|"right"; text:string };
export type PhotoMemory = { id:string; month:string; title:string; caption:string; date:string; src:string };
export type Gift = {
 recipient:string; sender:string; relationship:string; left:Character; right:Character;
 greeting:string; intro:string[]; wishes:string[]; discovered:number[];
 talks:Record<string,Dialogue[]>; letter:string; signature:string; template:string;
 music:string; volume:number; photos:PhotoMemory[];
};
export const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
export const defaultWishes = [
 "May your days be full of little reasons to smile.","May every new beginning bring you courage.",
 "May you always find a light on the difficult days.","May laughter find its way into ordinary moments.",
 "May your dreams keep growing with you.","May you feel appreciated in ways big and small.",
 "May good people walk beside you.","May every season bring a beautiful surprise.",
 "May you make memories worth keeping.","May you always have a place to feel at home.",
 "May kindness come back to you multiplied.","And may the next chapter be your favourite yet."
];
export const initialGift:Gift = {
 recipient:"",sender:"",relationship:"partner",
 left:{kind:"Boy",style:"Classic",hair:"Wavy",color:"#b77b5b",outfit:"Cozy",accessory:"Scarf",expression:"Happy"},
 right:{kind:"Girl",style:"Classic",hair:"Long",color:"#e4aa83",outfit:"Cozy",accessory:"Ribbon",expression:"Happy"},
 greeting:"A little city, made just for {{NAME}}",
 intro:["A cold night, a warm hand.","Every light in town is on tonight.","One year is ending, one is waiting.","Something beautiful is about to happen."],
 wishes:defaultWishes,discovered:[],
 talks:{
  cafe:[{id:"c1",speaker:"left",text:"I'm glad we found this little place."},{id:"c2",speaker:"right",text:"It feels like the world slowed down for us."},{id:"c3",speaker:"left",text:"What's one moment you'll keep forever?"},{id:"c4",speaker:"right",text:"All the tiny ones that became our story."},{id:"c5",speaker:"left",text:"Here's to making more of them."},{id:"c6",speaker:"right",text:"And to always finding our way back here."}],
  wheel:[{id:"w1",speaker:"left",text:"Look how far the lights go."},{id:"w2",speaker:"right",text:"Every one feels like a little possibility."},{id:"w3",speaker:"left",text:"Let's make a wish for what's next."},{id:"w4",speaker:"right",text:"As long as we keep exploring together."}],
  blossom:[{id:"b1",speaker:"left",text:"The petals look like tiny wishes."},{id:"b2",speaker:"right",text:"Maybe the best ones are already here."},{id:"b3",speaker:"left",text:"Then let's make room for more."},{id:"b4",speaker:"right",text:"One beautiful day at a time."}]
 },
 letter:"Dear {{NAME}},\n\nIf this little city could hold every lovely thing I wish for you, its streets would never end. Thank you for the moments, the laughter, and the memories that make life brighter.\n\nHere's to all the beautiful things still waiting for us.\n\nWith love,",signature:"{{YOUR_NAME}}",template:"Sweet and simple",music:"none",volume:65,photos:[]
};