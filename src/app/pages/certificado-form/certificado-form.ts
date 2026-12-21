import { Component } from '@angular/core';
import { SecondaryButton } from "../../components/secondary-button/secondary-button";
import { PrimaryButton } from "../../components/primary-button/primary-button";
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";

@Component({
  selector: 'app-certificado-form',
  imports: [SecondaryButton, PrimaryButton, ReactiveFormsModule],
  templateUrl: './certificado-form.html',
  styleUrl: './certificado-form.css',
})
export class CertificadoForm {
  form = new FormGroup({
    nome: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2), Validators.maxLength(100)],
    }),
    atividade: new FormControl<string>('', { nonNullable: true }),
    atividades: new FormControl<string[]>([], { nonNullable: true }),
  });

  atividades: string[] = ['Angular', 'React', 'Vue'];
}
