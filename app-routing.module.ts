import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListaIdeasComponent } from './lista-ideas/lista-ideas.component';

const routes: Routes = [
  { path: '', redirectTo: 'ideas', pathMatch: 'full' },
  { path: 'ideas', component: ListaIdeasComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}