import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { LoaderComponent } from './components/loader/loader.component';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { PanelMenuModule } from 'primeng/panelmenu';
import { AvatarModule } from 'primeng/avatar';
import { MenuModule } from 'primeng/menu';
import { TableModule } from 'primeng/table';
import { DialogModule } from 'primeng/dialog';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FileUploadModule } from 'primeng/fileupload';
import { InputNumberModule } from 'primeng/inputnumber';
import { CardModule } from 'primeng/card';
import { DropdownModule } from 'primeng/dropdown';
import { InputMaskModule } from 'primeng/inputmask';
import { RadioButtonModule } from 'primeng/radiobutton';
import { ToastModule } from 'primeng/toast';


@NgModule({
  declarations: [LoaderComponent],
  imports: [
    CommonModule,
    InputTextModule,
    PasswordModule,
    ButtonModule,
    CheckboxModule,
    ProgressSpinnerModule,
    PanelMenuModule,
    AvatarModule,
    MenuModule,
    TableModule,
    DialogModule,
    ConfirmDialogModule,
    FormsModule,
    ReactiveFormsModule,
    FileUploadModule,
    InputNumberModule,
    DropdownModule,
    InputTextModule,
    CardModule,
    InputMaskModule,
    RadioButtonModule,
    ToastModule
  ],
  exports: [
    InputTextModule,
    PasswordModule,
    ButtonModule,
    CheckboxModule,
    ProgressSpinnerModule,
    LoaderComponent,
    PanelMenuModule,
    AvatarModule,
    MenuModule,
    TableModule,
    DialogModule,
    ConfirmDialogModule,
    FormsModule,
    ReactiveFormsModule,
    FileUploadModule,
    InputNumberModule,
    DropdownModule,
    InputTextModule,
    CardModule,
    InputMaskModule,
    RadioButtonModule,
    ToastModule
  ]
})
export class SharedModule { }
