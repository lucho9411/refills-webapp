import { Component, OnInit } from '@angular/core';
import { SalesExportResponse, SalesRequest, SalesResponseList } from '../../../domain/models/sales-model';
import { ExportSalesUseCase, FindAllSalesUseCase, FindByOperatorSalesUseCase, FindByUserSalesUseCase } from '../../../application/usecases/sales.usecase';
import { MessageService } from 'primeng/api';
import { OperatorsService } from '../../../infraestructure/services/operators.service';
import { Operator, OperatorsList } from '../../../domain/models/operators-model';
import { UserInfo, UserInfoResponse } from '../../../../auth/domain/models/user.model';
import { FindAllSellerUseCase } from '../../../../auth/application/usecases/profiles.usecase';
import { DEFAULT_IMG } from '../../../../auth/domain/constants/auth.constants';

@Component({
  selector: 'refills-webapp-refills',
  templateUrl: './refills.component.html',
  styleUrl: './refills.component.scss'
})
export class RefillsComponent implements OnInit{

  sales: SalesRequest[] = [];
  searchText: string = '';
  filtro: string = 'todos';
  globalFilter: string = '';
  totalRecargas: number = 0;
  operators!: OperatorsList;
  sellers!: UserInfoResponse;
  defaultImg: string = DEFAULT_IMG;
  profilesDialog = false;
  operatorsDialog = false;
  profileFilterInfo!: UserInfo | null;
  operatorFilterInfo!: Operator | null;

  constructor(
    private readonly findAllSalesUseCase: FindAllSalesUseCase,
    private readonly findByUserSalesUseCase: FindByUserSalesUseCase,
    private readonly findByOperatorSalesUseCase: FindByOperatorSalesUseCase,
    private readonly exportSalesUseCase: ExportSalesUseCase,
    private readonly operatorsService: OperatorsService,
    private readonly profilesUseCase: FindAllSellerUseCase,
    private messageService: MessageService
  ){}

  ngOnInit(): void {
    this.loadOperators();
  }

   loadOperators(): void {
    this.operatorsService.getAll().pipe().subscribe({
      next: (list: OperatorsList) => {
        this.operators = list || [];
        this.loadSellers();
      },
      error: (err: any) => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: err?.message || 'Error cargando operadores' });
      }
    });
  }

  loadSellers(): void {
    this.profilesUseCase.execute().pipe().subscribe({
      next: (res: UserInfoResponse) => {
        this.sellers = res || [];
        this.findAll();
      },
      error: (err: any) => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: err?.message || 'Error cargando operadores' });
      }
    });
  }

  findAll(): void {
    this.sales = [];
    this.findAllSalesUseCase.execute().pipe().subscribe({
      next: (list: SalesResponseList) => {
        this.sales = list.data || [];
        this.sales.forEach((element, index) => {
          this.operators.data.forEach(element2 => {
            if (element2.id === element.operatorId){
              this.sales[index].operatorInfo = element2;
            }
          });
          this.sellers.data.forEach(element3 => {
            console.log('Element3:: ', element3);
            if (element3.userId === element.userId){
              this.sales[index].userInfo = element3;
            }
          });
        });
        this.calcularTotal();
      },
      error: (err: any) => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: err?.message || 'Error cargando operadores' });
      }
    });
  }

  calcularTotal() {
    this.totalRecargas = this.sales.reduce((sum, sale) => sum + sale.price, 0);
  }

  onGlobalFilter(event: Event, dt: any) {
    const input = event.target as HTMLInputElement;
    dt.filterGlobal(input.value, 'contains');
  }

  downloadCsv(): void {
    this.exportSalesUseCase.execute().pipe().subscribe({
      next: (res: SalesExportResponse) => {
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
      error: (err: any) => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: err?.message || 'Error cargando operadores' });
      }
    });
  }

  onFiltroChange(event: string): void {
    if (event && event != null) {
      switch(event) {
        case 'todos':
          this.findAll();
          break;
        case 'vendedor':
          this.profilesDialog = true;
          this.profileFilterInfo = null;
          break;
        case 'operador':
          this.operatorsDialog = true;
          this.operatorFilterInfo = null;
          break;
      }
    }
  }

  profileFilter(): void {
    this.sales = [];
    this.findByUserSalesUseCase.execute(this.profileFilterInfo!.email).pipe().subscribe({
      next: (list: SalesResponseList) => {
        this.profilesDialog = false;
        this.sales = list.data || [];
        this.sales.forEach((element, index) => {
          this.operators.data.forEach(element2 => {
            if (element2.id === element.operatorId){
              this.sales[index].operatorInfo = element2;
            }
          });
          this.sellers.data.forEach(element3 => {
            if (element3.userId === element.userId){
              this.sales[index].userInfo = element3;
            }
          });
        });
        this.calcularTotal();
      },
      error: (err: any) => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: err?.message || 'Error cargando operadores' });
      }
    });
  }

  operatorFilter(): void {
    this.sales = [];
    this.findByOperatorSalesUseCase.execute(this.operatorFilterInfo!.code).pipe().subscribe({
      next: (list: SalesResponseList) => {
        this.operatorsDialog = false;
        this.sales = list.data || [];
        this.sales.forEach((element, index) => {
          this.operators.data.forEach(element2 => {
            if (element2.id === element.operatorId){
              this.sales[index].operatorInfo = element2;
            }
          });
          this.sellers.data.forEach(element3 => {
            if (element3.userId === element.userId){
              this.sales[index].userInfo = element3;
            }
          });
        });
        this.calcularTotal();
      },
      error: (err: any) => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: err?.message || 'Error cargando operadores' });
      }
    });
  }

  hideProfilesDialog(): void {
    this.profilesDialog = false;
  }

  hideOperatorsDialog(): void {
    this.operatorsDialog = false;
  }
}
