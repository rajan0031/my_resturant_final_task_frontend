import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../user-service';
@Component({
  selector: 'app-all-users-page',
  imports: [CommonModule, FormsModule],
  templateUrl: './all-users-page.html',
  styleUrls: ['./all-users-page.css'],
})
export class AllUsersPage {
  users: any[] = [];
  selectedUser: any = null;

  constructor(private userService: UserService) {}

  async ngOnInit() {
    this.users = await this.userService.getAllUsers();
  }

  editUser(user: any) {
    this.selectedUser = { ...user, password: '' }; // allow password update
  }

  async updateUser() {
    if (!this.selectedUser) return;
    try {
      const updated = await this.userService.updateUser(
        this.selectedUser.id,
        this.selectedUser
      );
      alert(`User "${updated.name}" updated successfully!`);
      this.users = await this.userService.getAllUsers();
      this.selectedUser = null;
    } catch (error) {
      alert('Failed to update user.');
    }
  }

  async deleteUser(userId: number) {
    if (!confirm('Are you sure you want to delete this user?')) return;
    try {
      const msg = await this.userService.deleteUser(userId);
      alert(msg);
      this.users = await this.userService.getAllUsers();
    } catch (error) {
      alert('Failed to delete user.');
    }
  }

  cancelEdit() {
    this.selectedUser = null;
  }
}
