# Refills WebApp

Aplicación **Angular 18 + PrimeNG** para la gestión de recargas y seguridad.  
Incluye autenticación, manejo de perfiles, ventas y administración.  

---

## 🚀 Tecnologías utilizadas

- [Angular 18](https://angular.io/)
- [PrimeNG](https://primeng.org/) (componentes UI)
- [RxJS](https://rxjs.dev/) (programación reactiva)
- [TypeScript](https://www.typescriptlang.org/)
- [SCSS](https://sass-lang.com/) (estilos)
- [Vite](https://vitejs.dev/) (builder rápido para Angular)

---

## 📦 Requisitos previos

Asegúrate de tener instalado:

- **Node.js** v18 o superior  
- **Angular CLI** v18:  
  ```bash
  npm install -g @angular/cli

    Git (opcional, para clonar repositorios)

⚙️ Instalación

    Clonar el repositorio:

git clone <url-del-repo>
cd refills-webapp

Instalar dependencias:

    npm install

▶️ Ejecución en desarrollo

Levantar el servidor local con:

ng serve

Por defecto se abrirá en:
👉 http://localhost:4200
🛠️ Build para producción

Compilar la aplicación optimizada:

ng build --configuration production

El resultado se genera en la carpeta:

dist/refills-webapp/

📁 Estructura del proyecto — Arquitectura hexagonal por módulos

En este proyecto se aplica la arquitectura hexagonal (Ports & Adapters) a nivel de módulos por funcionalidad (feature modules).
Cada módulo implementa sus capas separadas: domain, application (usecases), infrastructure (services/adapters) y ui.
Esto mantiene la lógica de negocio independiente del framework/UI, facilita testing y mejora la mantenibilidad.

src/
└── app/
    ├── core/                      # Core app-level (singleton services, interceptors, guards)
    │   ├── interceptors/
    │   ├── guards/
    │   ├── services/              # ej. token.service, loader.service, error.service
    │   └── core.module.ts
    │
    ├── shared/                    # Shared UI components, pipes, directives, SharedModule
    │   ├── components/
    │   ├── pipes/
    │   ├── directives/
    │   └── shared.module.ts
    │
    ├── modules/                   # Feature modules (hexagonal per feature)
    │   ├── auth/                  # Módulo Auth
    │   │   ├── application/
    │   │   │   └── usecases/      # LoginUseCase, LogoutUseCase
    │   │   ├── domain/
    │   │   │   ├── models/        # auth-request.model.ts, auth-response.model.ts
    │   │   │   └── repositories/  # abstract AuthRepository
    │   │   ├── infrastructure/
    │   │   │   └── services/      # auth.service.ts implements AuthRepository
    │   │   └── ui/
    │   │       └── pages/         # login.component.ts (+ html/scss), auth.module.ts
    │   │
    │   ├── sales/                 # Módulo Sales / Recargas
    │   │   ├── application/
    │   │   │   └── usecases/      # findAllSales.usecase.ts, createSale.usecase.ts
    │   │   ├── domain/
    │   │   │   ├── models/        # sale.model.ts
    │   │   │   └── repositories/  # abstract SalesRepository
    │   │   ├── infrastructure/
    │   │   │   └── services/      # sales.service.ts (http client)
    │   │   └── ui/
    │   │       └── pages/         # sales.component.ts/html/scss, routing
    │   │
    │   └── profiles/              # Módulo Profiles (sellers)
    │       └── ...                # misma estructura
    │
    ├── app-routing.module.ts
    └── app.module.ts



🔍 Capas por módulo
1. domain/

Define modelos/entidades y contratos (repositories).

No depende de Angular ni HTTP.

Ejemplo:

export abstract class SalesRepository {
  abstract findAll(): Observable<Sale[]>;
  abstract create(payload: SaleRequest): Observable<SaleData>;
}

2. application/usecases/

Implementa casos de uso (XxxUseCase).

Orquesta la lógica de negocio usando repositorios.

Ejemplo:

@Injectable({ providedIn: 'root' })
export class FindAllSalesUseCase {
  constructor(private repo: SalesRepository) {}
  execute(): Observable<Sale[]> {
    return this.repo.findAll();
  }
}

3. infrastructure/services/ (adapters)

Implementación concreta de repositorios (HTTP, storage, etc).

Traduce la API al contrato del dominio.

Ejemplo:

@Injectable()
export class SalesService extends SalesRepository {
  constructor(private http: HttpClient) { super(); }
  override findAll(): Observable<Sale[]> {
    return this.http.get<Sale[]>(`${environment.apiUrl}/users/sales`);
  }
}

4. ui/pages/

Componentes y páginas.

Solo consumen usecases → nunca llaman repositorios directo.

Ejemplo:

constructor(private findAllSales: FindAllSalesUseCase) {}
ngOnInit(){ this.findAllSales.execute().subscribe(sales => this.sales = sales); }


🔁 Flujo de dependencias

UI (component) llama → FindAllSalesUseCase

UseCase invoca → SalesRepository

Infra (SalesService) implementa el repositorio con HttpClient.

Backend API responde → datos regresan al componente.


🛠️ Convenciones

UseCase: xxxx.usecase.ts (XxxxUseCase).

Repository: xxxx.repository.ts (abstract class).

Service: xxxx.service.ts (implementación concreta).

Modelos: *.model.ts.

UI: component.ts/html/scss.


📌 Ejemplo de provider

En el módulo de cada feature:

@NgModule({
  providers: [
    { provide: SalesRepository, useClass: SalesService }
  ]
})
export class SalesModule {}


🧩 Añadir un nuevo módulo (ejemplo operators)

Crear carpeta modules/operators/ con las 4 capas.

Definir OperatorRepository en domain.

Implementar OperatorService en infra.

Crear FindOperatorsUseCase en application.

Registrar provider en operators.module.ts.

Usar FindOperatorsUseCase en el componente.


🧩 Scripts disponibles

En package.json puedes usar:

    npm start → Ejecuta la app en desarrollo

    npm run build → Compila para producción

    npm run lint → Corre linter

    npm test → Ejecuta pruebas unitarias


🔐 Autenticación

El proyecto maneja autenticación JWT (integrado con el backend).
Los tokens se almacenan en sessionStorage y se usan en las peticiones HTTP vía interceptores.
👥 Autores

    Equipo Refills Security App

    Desarrollado con ❤️ en Angular + PrimeNG


    ## 🚀 Demo

Puedes probar la aplicación aquí:  
👉 [Refills WebApp - DEMO](http://5.78.73.87:8080/refills-webapp/)

Usuarios de Prueba

ADMIN(1)
Este usuario tiene acceso completo al CRUD de Operadores (crear, leer, editar, buscar, cambiar imagen y hasta exportar a excel). También puede ver un informe de las recargas realizadas por los usuarios con rol SELLER. puede filtrar por vendedor (usuario SELLER) y por operador. También puede realizar búsquedas avanzadas.
* admin.123@hotmail.com
* Lucho..1070

SELLER(2)
Este usuario solo cuenta con la funcionalidad de realizar y vender recargas.
* pruebas@gmail.com
* Pruebas..123
--------------------
* valentina123@gmail.com
* Valentina.123.