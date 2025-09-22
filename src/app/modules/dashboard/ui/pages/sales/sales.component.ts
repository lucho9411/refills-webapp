import { Component, OnInit } from '@angular/core';
import { Operator, OperatorsList } from '../../../domain/models/operators-model';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { OperatorsService } from '../../../infraestructure/services/operators.service';
import { MessageService } from 'primeng/api';
import { CreateSaleUseCase } from '../../../application/usecases/sales.usecase';
import { SalesRequest } from '../../../domain/models/sales-model';
import { TokenService } from '../../../../auth/infraestructure/services/token.service';

@Component({
  selector: 'refills-webapp-sales',
  templateUrl: './sales.component.html',
  styleUrl: './sales.component.scss'
})
export class SalesComponent implements OnInit{

  recargaForm!: FormGroup;
  operators!: OperatorsList;
  loading: boolean = false;
  userId!: number | undefined;

  constructor(
    private fb: FormBuilder,
    private readonly operatorsServices: OperatorsService,
    private messageService: MessageService,
    private createSale: CreateSaleUseCase,
    private tokenService: TokenService
  ) {
    this.userId = this.tokenService.getUserInfo().id;
  }

  ngOnInit(): void {
    this.initForm();
    this.loadOperators();
  }

  private initForm(): void {
    this.recargaForm = this.fb.group({
      phone: [{ value: '', disabled: true }, [Validators.required]],
      operator: [null, Validators.required],
      price: [{ value: null, disabled: true }, [Validators.required, Validators.min(1000), Validators.max(100000)]],
      description: [{ value: '', disabled: true }]
    });
  }

  valueChangesForm(): void {
    this.recargaForm.get('operator')?.valueChanges.subscribe(value => {
      const phoneControl = this.recargaForm.get('phone');
      const priceControl = this.recargaForm.get('price');
      const descriptionControl = this.recargaForm.get('description');
      if (value) {
        phoneControl?.enable();
        priceControl?.enable();
        descriptionControl?.enable();
      } else {
        phoneControl?.disable();
        priceControl?.disable();
        descriptionControl?.disable();
      }
    });
  }

  loadOperators(): void {
    this.operatorsServices.getAll().pipe().subscribe({
      next: (list: OperatorsList) => {
        this.operators = list|| [];
        this.valueChangesForm();
      },
      error: (err: any) => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: err?.message || 'Error cargando operadores' });
      }
    });
  }

  onSubmit(): void {
    if (this.recargaForm.invalid) {
      this.recargaForm.markAllAsTouched();
      return;
    }

    const form = this.recargaForm.value;

    const payload: SalesRequest = {
      price: form.price,
      phoneNumber: String(form.phone).replace(/\D/g, ''),
      description: form.description ?? null,
      userId: this.userId,
      operatorId: form.operator.id ?? form.operator
    };

    this.loading = true;

    this.createSale.execute(payload).pipe().subscribe({
      next: (sale) => {
        this.messageService.add({ severity: 'success', summary: 'Recarga creada', detail: `ID ${sale?.data?.id}` });
        this.recargaForm.reset();
        this.loadOperators();
      },
      error: (err: any) => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: err?.message || 'No se pudo crear la recarga' });
      }
    });
  }


}
