import { Component, ElementRef, inject, QueryList, signal, ViewChildren } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { FormGroup, FormControl, ReactiveFormsModule, FormArray } from '@angular/forms';
import { HelperService, jsonValidator } from './helper';
import { NotificationComponent } from "./notification/notification.component";
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { DifferenceDialogComponent } from './difference-dialog/difference-dialog.component';

@Component({
  selector: 'app-root',
  imports: [
    TranslatePipe,
    ReactiveFormsModule,
    NotificationComponent,
    MatButtonModule,
    MatTooltipModule,
    MatMenuModule,
    MatIconModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  languages = ['en', 'de', 'it', 'fr','es', 'ja', 'hi','uk']
  @ViewChildren('fileUploader') private fileUploader!: QueryList<ElementRef<HTMLInputElement>>;
  errorMessage = signal('');
  private translate = inject(TranslateService);
  private helperService = inject(HelperService);
  readonly dialog = inject(MatDialog);

  protected appForm = new FormGroup(
    {
      jsons: new FormArray(
        [
          new FormControl<string>('', { validators: jsonValidator }),
          new FormControl<string>('', { validators: jsonValidator })
        ]
      )
    }
  );

  constructor(
  ) {
    this.translate.addLangs(this.languages);
    this.translate.setFallbackLang('en');
    this.translate.use('en');
  }

  uploadJson(index: number) {
    this.fileUploader.get(index)?.nativeElement.click();
  }

  onFileSelect(event: Event, index: number) {
    const file = ((event.target) as HTMLInputElement).files?.[0];
    if (!file) { return }

    this.helperService.readFileAsJson(file).then((result) => {
      this.appForm.controls.jsons.controls[index].setValue(result)
    }).catch(
      (errorKey) => { this.sendNotification(this.translate.instant(errorKey)) }
    )
  }

  compareJson() {
    const jsons = this.appForm.controls.jsons.value;
    const result = this.helperService.compareJSONs(JSON.parse(jsons[0]!), JSON.parse(jsons[1]!));
    this.dialog.open(DifferenceDialogComponent, {
      data: result
    })
  }

  switchLanguage(languageCode: string) {
    this.translate.use(languageCode)
  }

  private sendNotification(message: string) {
    this.errorMessage.set(message);
    setTimeout(() => {
      this.errorMessage.set('')
    }, 6000);
  }
}
