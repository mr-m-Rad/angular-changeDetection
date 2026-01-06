import { computed, Injectable, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MessagesService {
  // messages$ = new BehaviorSubject<string[]>([]);

  private message = signal<string[]>([]);
  allMessages = this.message.asReadonly();

  addMessage(message: string) {
    this.message.update((old) => {
      return [...old, message];
    });

    // this.messages$.next([...this.message]);
  }
}
