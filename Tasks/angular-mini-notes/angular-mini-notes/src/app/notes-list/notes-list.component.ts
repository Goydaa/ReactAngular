import { Component, OnInit, inject } from '@angular/core';
import { Note, NoteService } from '../note.service';

@Component({
  selector: 'app-notes-list',
  standalone: true,
  templateUrl: './notes-list.component.html',
})
export class NotesListComponent implements OnInit {
  private noteService = inject(NoteService);

  notes: Note[] = [];
  isLoading = true;
  errorMessage = '';

  ngOnInit(): void {
    this.noteService.getNotes().subscribe({
      next: (data) => {
        this.notes = data;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Не удалось загрузить заметки. Запущен ли json-server (npm run api)?';
        this.isLoading = false;
      },
    });
  }

  remove(id: number): void {
    this.noteService.deleteNote(id).subscribe({
      // после успешного удаления на сервере убираем заметку из локального массива
      next: () => (this.notes = this.notes.filter((n) => n.id !== id)),
      error: () => (this.errorMessage = 'Не удалось удалить заметку'),
    });
  }
}
