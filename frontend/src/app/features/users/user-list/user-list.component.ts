import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AuthService } from '../../../core/services/auth.service';
import { User } from '../../../core/models/user.model';
import { UserService } from '../../../core/services/user.service';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss',
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  loading = true;
  errorMessage = '';

  constructor(private userService: UserService, public authService: AuthService) {}

  ngOnInit(): void {
    this.authService.loadCurrentUser().subscribe();
    this.fetchUsers();
  }

  fetchUsers(): void {
    this.loading = true;
    this.userService.list().subscribe({
      next: (users) => {
        this.users = users;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Não foi possível carregar os usuários.';
        this.loading = false;
      },
    });
  }

  remove(user: User): void {
    if (!confirm(`Excluir o usuário "${user.username}"?`)) {
      return;
    }

    this.userService.delete(user.id).subscribe(() => {
      this.users = this.users.filter((u) => u.id !== user.id);
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
