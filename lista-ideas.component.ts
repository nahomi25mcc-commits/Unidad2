import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import * as Actions from '../store/actions';

@Component({
 selector: 'app-lista-ideas',
 templateUrl: './lista-ideas.component.html'
})
export class ListaIdeasComponent {

 ideas$ = this.store.select('ideas');

 constructor(private store: Store<any>) {}

 agregarIdea(idea:any) {
   this.store.dispatch(
     Actions.agregarIdea({ idea })
   );
 }

 eliminar(id:number) {
   this.store.dispatch(
     Actions.eliminarIdea({ id })
   );
 }

 votoPositivo(id:number) {
   this.store.dispatch(
     Actions.votoPositivo({ id })
   );
 }

 votoNegativo(id:number) {
   this.store.dispatch(
     Actions.votoNegativo({ id })
   );
 }

}