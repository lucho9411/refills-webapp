import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LoaderService } from '../../services/loader.service';
import { Observable, Subject } from 'rxjs';

@Component({
  selector: 'refills-webapp-loader',
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoaderComponent {

  isLoading: Observable<boolean>;

  constructor(private readonly loaderService: LoaderService) {
    this.isLoading = this.loaderService.isLoading;
  }
  

}
