import { Component } from '@angular/core';
import { NbDialogRef } from '@nebular/theme';

@Component({
  selector: 'app-showcase-dialog',
  standalone: false,
  templateUrl: './showcase-dialog.component.html'
})
export class ShowcaseDialogComponent {
  title: string = 'Dialog';
  message: string = '';

  constructor(protected ref: NbDialogRef<ShowcaseDialogComponent>) {}

  dismiss() {
    this.ref.close();
  }
}
