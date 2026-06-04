import { Component, EventEmitter, Output } from '@angular/core';
import {
 FormBuilder,
 FormGroup,
 Validators,
 AbstractControl,
 ValidationErrors
} from '@angular/forms';

@Component({
 selector: 'app-formulario-idea',
 templateUrl: './formulario-idea.component.html'
})
export class FormularioIdeaComponent {

 @Output()
 nuevaIdea = new EventEmitter<any>();

 formulario: FormGroup;

 constructor(private fb: FormBuilder) {

   this.formulario = this.fb.group({
     titulo: [
       '',
       [
         Validators.required,
         this.longitudMinima(5)
       ]
     ],
     descripcion: ['', Validators.required]
   });

 }

 longitudMinima(min: number) {

   return (control: AbstractControl): ValidationErrors | null => {

     if (!control.value) {
       return null;
     }

     return control.value.length < min
       ? { longitudMinima: true }
       : null;
   };
 }

 guardar() {

   if (this.formulario.valid) {
     this.nuevaIdea.emit(this.formulario.value);
     this.formulario.reset();
   }

 }
}