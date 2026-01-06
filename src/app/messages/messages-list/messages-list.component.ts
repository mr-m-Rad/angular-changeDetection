import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  inject,
  OnInit,
} from '@angular/core';
import { MessagesService } from '../messages.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-messages-list',
  standalone: true,
  templateUrl: './messages-list.component.html',
  styleUrl: './messages-list.component.css',
  // imports: [AsyncPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessagesListComponent {
  private massageService = inject(MessagesService);

  messages = this.massageService.allMessages;

  // messages$ = this.massageService.messages$; async pipe way

  //without async pipe // use when you want to do more than just outputting
  // private cdRef = inject(ChangeDetectorRef);
  // private destRef = inject(DestroyRef);
  // messages: string[] = [];
  // ngOnInit() {
  //   const subs = this.massageService.messages$.subscribe((m) => {
  //     this.messages = m;
  //     this.cdRef.markForCheck();
  //     this.destRef.onDestroy(() => {
  //       subs.unsubscribe();
  //     });
  //   });
  // }

  // get messages() {
  //   return this.massageService.allMessages;
  // }

  get debugOutput() {
    console.log('[MessagesList] "debugOutput" binding re-evaluated.');
    return 'MessagesList Component Debug Output';
  }
}
