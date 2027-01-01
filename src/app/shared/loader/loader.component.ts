import { Component, inject, OnInit } from '@angular/core';
import { AsyncPipe } from '@angular/common';

import { LoaderService } from '../../../services/loader.service';

@Component({
  selector: 'app-loader',
  imports: [AsyncPipe],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.scss',
})
export class LoaderComponent implements OnInit {
readonly loaderService = inject(LoaderService);

ngOnInit(): void {
  this.loaderService.showLoader();
  
  setTimeout(() => {
    this.loaderService.hideLoader();
  }, 2000)
}
}
