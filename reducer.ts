import { createReducer, on } from '@ngrx/store';
import * as Actions from './actions';

export interface Idea {
 id:number;
 titulo:string;
 descripcion:string;
 votos:number;
}

export const estadoInicial: Idea[] = [];

export const ideasReducer = createReducer(

 estadoInicial,

 on(Actions.agregarIdea, (state, { idea }) => [
   ...state,
   {
     ...idea,
     id: Date.now(),
     votos: 0
   }
 ]),

 on(Actions.eliminarIdea, (state, { id }) =>
   state.filter(x => x.id !== id)
 ),

 on(Actions.votoPositivo, (state, { id }) =>
   state.map(i =>
     i.id === id
       ? { ...i, votos: i.votos + 1 }
       : i
   )
 ),

 on(Actions.votoNegativo, (state, { id }) =>
   state.map(i =>
     i.id === id
       ? { ...i, votos: i.votos - 1 }
       : i
   )
 )

);