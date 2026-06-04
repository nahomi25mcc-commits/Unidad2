import { createAction, props } from '@ngrx/store';

export const agregarIdea = createAction(
 '[Ideas] Agregar',
 props<{ idea:any }>()
);

export const eliminarIdea = createAction(
 '[Ideas] Eliminar',
 props<{ id:number }>()
);

export const votoPositivo = createAction(
 '[Ideas] Voto Positivo',
 props<{ id:number }>()
);

export const votoNegativo = createAction(
 '[Ideas] Voto Negativo',
 props<{ id:number }>()
);