import { Component, OnInit } from '@angular/core';
import { User } from '../user.model';
import { StorageService } from '../storage.service';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule],
  templateUrl: './user.html',
  styleUrls: ['./user.css']
})
export class UserComponent implements OnInit {
  users: User[] = [];
  newUser: User = { id: 0, name: '', email: '' };
  editingUser: User | null = null;

  constructor(private storageService: StorageService) {}

  ngOnInit() {
    this.users = this.storageService.getUsers();
  }

  addUser() {
    if (!this.newUser.name || !this.newUser.email) return;

    this.newUser.id = new Date().getTime();
    this.users.push({ ...this.newUser });
    this.storageService.saveUsers(this.users);
    this.newUser = { id: 0, name: '', email: '' };
  }

  editUser(user: User) {
    this.editingUser = { ...user };
  }

  updateUser() {
    if (this.editingUser) {
      const index = this.users.findIndex(u => u.id === this.editingUser!.id);
      if (index > -1) {
        this.users[index] = { ...this.editingUser };
        this.storageService.saveUsers(this.users);
      }
      this.editingUser = null;
    }
  }

  deleteUser(id: number) {
    this.users = this.users.filter(u => u.id !== id);
    this.storageService.saveUsers(this.users);
  }

  cancelEdit() {
    this.editingUser = null;
  }
}
