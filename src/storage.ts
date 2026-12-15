import {openDB} from 'idb';import {initialState,type State} from './engine';
const DB='numi-learning',STORE='app-state',KEY='current';let memory:State|undefined;
async function db(){return openDB(DB,1,{upgrade(d){d.createObjectStore(STORE);}});}
export async function loadState():Promise<State>{try{const value=await (await db()).get(STORE,KEY);if(value){memory=value as State;return memory;}}catch{}try{const raw=localStorage.getItem('numi-state');if(raw){memory=JSON.parse(raw);return memory!;}}catch{}memory=initialState();return memory;}
export async function saveState(value:State){memory=value;try{await (await db()).put(STORE,value,KEY);}catch{}try{localStorage.setItem('numi-state',JSON.stringify(value));}catch{}}
