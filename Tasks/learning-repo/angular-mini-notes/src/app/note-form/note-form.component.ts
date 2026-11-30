import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NoteService } from '../note.service';

@Component({
  selector: 'app-note-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './note-form.component.html',
  styles: [`
    form { display: flex; flex-direction: column; gap: 14px; max-width: 420px; }
    input, textarea { width: 100%; padding: 8px; }
    .invalid { border-color: #dc2626; }
  `],
})
export class NoteFormComponent {
  private fb = inject(FormBuilder);
  private noteService = inject(NoteService);

  // nonNullable: после reset() поля возвращаются к '' (а не к null)
  noteForm = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    text: ['', [Validators.required, Validators.minLength(5)]],
  });

  successMessage = '';
  errorMessage = '';

  get title() { return this.noteForm.get('title'); }
  get text() { return this.noteForm.get('text'); }

  onSubmit(): void {
    this.successMessage = '';
    this.errorMessage = '';

    if (this.noteForm.invalid) {
      this.noteForm.markAllAsTouched(); // показать все ошибки
      return;
    }

    this.noteService.addNote(this.noteForm.getRawValue()).subscribe({
      next: () => {
        this.noteForm.reset();
        this.successMessage = 'Заметка создана';
      },
      error: () => (this.errorMessage = 'Не удалось создать заметку'),
    });
  }
}
