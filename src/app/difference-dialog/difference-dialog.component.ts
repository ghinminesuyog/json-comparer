import { Component, inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogRef, MatDialogContent, MatDialogActions,
  MatDialogClose, MatDialogTitle
} from '@angular/material/dialog';
import { MatButton } from '@angular/material/button';
import { TranslateModule } from '@ngx-translate/core';
import { DifferenceTypes, JsonDifferenceObject } from '../helper';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-difference-dialog',
  imports: [TranslateModule,CommonModule, MatDialogContent, MatDialogActions, MatDialogClose, MatButton, MatDialogTitle],
  templateUrl: './difference-dialog.component.html',
  styleUrl: './difference-dialog.component.scss',
})
export class DifferenceDialogComponent {
  readonly dialogRef = inject(MatDialogRef<DifferenceDialogComponent>);
  readonly jsonKeyDifferences = inject<JsonDifferenceObject>(MAT_DIALOG_DATA);
  readonly DifferenceType = DifferenceTypes
}
