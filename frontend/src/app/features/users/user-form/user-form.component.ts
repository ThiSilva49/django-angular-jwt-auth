import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { UserService } from '../../../core/services/user.service';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss',
})
export class UserFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  form = this.fb.group({
    username: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    first_name: [''],
    last_name: [''],
    bio: [''],
    password: [''],
  });

  userId: number | null = null;
  isEditMode = false;
  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.userId = Number(idParam);
      this.isEditMode = true;
      this.userService.get(this.userId).subscribe((user) => {
        this.form.patchValue({
          username: user.username,
          email: user.email,
          first_name: user.first_name,
          last_name: user.last_name,
          bio: user.bio,
        });
      });
    }
  }

  submit(): void {
    if (this.form.invalid) {
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    const payload = { ...this.form.getRawValue() };

    if (!payload.password) {
      delete (payload as any).password;
    }

    const request = this.isEditMode
      ? this.userService.update(this.userId as number, payload as any)
      : this.userService.create(payload as any);

    request.subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/users']);
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Não foi possível salvar. Verifique os dados informados.';
      },
    });
  }
}
