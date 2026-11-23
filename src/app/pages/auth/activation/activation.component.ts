import { UserService } from '@/core/services';
import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { Fluid } from 'primeng/fluid';
import { InputTextModule } from 'primeng/inputtext';
import { MessageModule } from 'primeng/message';
import { RippleModule } from 'primeng/ripple';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
    selector: 'app-new-password',
    standalone: true,
    imports: [CommonModule, InputTextModule, ButtonModule, RouterModule, Fluid, RippleModule, MessageModule, TranslatePipe],
    templateUrl: './activation.component.html',
    providers: [MessageService]
})
export class ActivationComponent {
    loading = false;
    token: string;
    doLogin = false;
    messages = signal<any[]>([]);
    notification: any;

    constructor(
        private route: ActivatedRoute,
        private userService: UserService,
    ) {
        this.token = this.route.snapshot.data['tokenResolve'];
        this.activateUser();
    }

    // The link token is the whole request; the server decides the resulting status.
    activateUser(): void {
        this.loading = true;
        this.userService.activate(this.token).subscribe({
            next: () => {
                this.loading = false;
                this.setNotification();
            },
            error: error => {
                this.loading = false;
                this.setNotification(true, error);
            }
        });
    }


    setNotification(error?: boolean, errorMessage?: string): void {
        if (error) {
            this.notification = {} as Notification;
            this.notification.icon = 'bi bi-exclamation-triangle';
            this.notification.state = 'error';
            // Backend message when present; otherwise a key translated in the template (follows language switches).
            this.notification.message = errorMessage;
            this.notification.messageKey = 'auth.activation.error';
        } else {
            this.notification = {} as Notification;
            this.notification.icon = 'bi bi-check2-circle'
            this.notification.state = 'success';
            this.notification.messageKey = 'auth.activation.success';
        }
    }
}
