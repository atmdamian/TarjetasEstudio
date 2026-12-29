import { Component } from '@angular/core';
import { CvComponent } from '../../components/cv.component/cv.component';

@Component({
  selector: 'app-cv-page',
  imports: [CvComponent],
  template: '<app-cv></app-cv>',
})
export class CvPage {}
