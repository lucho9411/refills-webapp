import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ConfirmationService, MessageService } from 'primeng/api';
import { LoaderService } from '../../../../../shared/services/loader.service';
import { Table } from 'primeng/table';
import { DataOperator, Operator, OperatorsList } from '../../../domain/models/operators-model';
import { finalize } from 'rxjs';
import { OperatorsService } from '../../../infraestructure/services/operators.service';

@Component({
  selector: 'refills-webapp-operators',
  templateUrl: './operators.component.html',
  styleUrl: './operators.component.scss'
})
export class OperatorsComponent implements OnInit {

  // flags
  loadingList = false;

  @ViewChild('dt') dt?: Table;

  operators!: OperatorsList;
  operator!: DataOperator;
  operatorForm!: FormGroup;
  operatorDialog = false;
  operatorImgDialog = false;
  operatorSubmitting = false;
  selectedOperator: Operator | null = null;
  uploadDialogVisible = true;

  constructor(
    private fb: FormBuilder,
    private operatorsService: OperatorsService,
    private messageService: MessageService,
    private loaderService: LoaderService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadOperators();
  }

  private initForm(): void {
    this.operatorForm = this.fb.group({
      id: [null],
      code: ['', [Validators.required, Validators.maxLength(20)]],
      name: ['', [Validators.required, Validators.maxLength(100)]],
      image: [''],
      description: ['', [Validators.maxLength(500)]]
    });
  }

  /* ====== Load ====== */
  loadOperators(): void {
    this.loadingList = true;
    this.operatorsService.getAll().pipe().subscribe({
      next: (list: OperatorsList) => {
        this.operators = list || [];
      },
      error: (err: any) => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: err?.message || 'Error cargando operadores' });
      }
    });
  }

  openNew(): void {
    this.selectedOperator = null;
    this.operatorForm.reset();
    this.operatorDialog = true;
  }

  editOperator(op: Operator): void {
    this.selectedOperator = { ...op };
    this.operatorForm.patchValue(this.selectedOperator);
    this.operatorDialog = true;
  }

  hideDialog(): void {
    this.operatorDialog = false;
    this.operatorForm.reset();
  }

  saveOperator(): void {
    if (this.operatorForm.invalid) {
      this.operatorForm.markAllAsTouched();
      return;
    }

    const payload: Operator = this.operatorForm.value;
    const isEdit = !!payload.id;

    this.operatorSubmitting = true;
    this.loaderService.show();

    const obs$ = isEdit
      ? this.operatorsService.update(payload.id as any, payload)
      : this.operatorsService.create(payload);

    obs$.pipe(
      finalize(() => {
        this.operatorSubmitting = false;
        this.loaderService.hide();
      })
    ).subscribe({
      next: (saved: DataOperator) => {
        if (isEdit) {
          // reemplazar en la lista local
          this.operators.data = this.operators.data.map(o => (o.id === saved.data.id ? saved.data : o));
          this.messageService.add({ severity: 'success', summary: 'Operador actualizado', detail: `${saved.data.name} actualizado correctamente.` });
        } else {
          // insertar al inicio para visibilidad inmediata
          this.operators.data = [saved.data, ...this.operators.data];
          this.messageService.add({ severity: 'success', summary: 'Operador creado', detail: `${saved.data.name} creado correctamente.` });
        }
        this.hideDialog();
      },
      error: (err: any) => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: err?.message || 'No se pudo crear el operador' });
      }
    });
  }

  /* ====== Utilities ====== */
  applyFilterGlobal($event: any, stringVal: string) {
    // si el template define #dt, este método puede llamarse desde (input)
    if (this.dt) {
      this.dt.filterGlobal(($event.target ? $event.target.value : $event), stringVal);
    }
  }

  // helper para mostrar la imagen de fallback si no hay url
  getImageOrPlaceholder(image?: string) {
    return image && image.length ? image : 'assets/images/operator-placeholder.png';
  }

  onGlobalFilter(event: Event, dt: any) {
    const input = event.target as HTMLInputElement;
    dt.filterGlobal(input.value, 'contains');
  }

  openImageDialog(operator: any): void {
    this.selectedOperator = { ...operator };
    this.operatorImgDialog = true;
  }

  onUpload(event: any) {
    const file: File = event.files[0];
    if (file) {
      console.log('Imagen seleccionada:', file);
  
      const formData = new FormData();
      formData.append('image', file);
  
      this.operatorsService.setImage(this.selectedOperator?.code, formData).subscribe({
        next: () => {
          this.operatorImgDialog = false;
          this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Imagen actualizada' });
          this.loadOperators();
        },
        error: () => {
          this.operatorImgDialog = false;
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo subir la imagen' });
        }
      });
    }
  }

  downloadCsv(): void {
    this.operatorsService.exportCsv().subscribe({
      next: (res) => {
        const byteCharacters = atob(res.data);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: 'text/csv;charset=utf-8;' });
  
        // Crear enlace temporal y disparar descarga
        const link = document.createElement('a');
        const url = window.URL.createObjectURL(blob);
        link.href = url;
        link.setAttribute('download', 'downloadCSV');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      },
      error: (err) => {
        console.error('Error exportando CSV:', err);
      }
    });
  }

}
