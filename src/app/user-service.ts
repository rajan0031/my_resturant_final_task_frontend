import { Injectable } from '@angular/core';
import axios from 'axios';
import { host } from '../utils/Backend_apis';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  async getAllUsers() {
    const query = `
      query {
        userquery {
          getalluser {
            id
            name
            email
            role
          }
        }
      }
    `;

    try {
      const response = await axios.post(
        host,
        { query },
        { headers: { 'Content-Type': 'application/json' } }
      );
      return response.data.data?.userquery?.getalluser || [];
    } catch (error) {
      console.error('Error fetching users:', error);
      return [];
    }
  }

  async updateUser(userId: number, user: any) {
    const mutation = `
      mutation UpdateUser($id: Int!, $user: UserInput!) {
        usermutation {
          updateuser(id: $id, user: $user) {
            id
            name
            email
            role
          }
        }
      }
    `;

    try {
      const response = await axios.post(
        host,
        { query: mutation, variables: { id: userId, user } },
        { headers: { 'Content-Type': 'application/json' } }
      );
      return response.data.data?.usermutation?.updateuser;
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  }

  async deleteUser(userId: number) {
    const mutation = `
      mutation DeleteUser($id: Int!) {
        usermutation {
          deleteuser(id: $id)
        }
      }
    `;

    try {
      const response = await axios.post(
        host,
        { query: mutation, variables: { id: userId } },
        { headers: { 'Content-Type': 'application/json' } }
      );
      return response.data.data?.usermutation?.deleteuser;
    } catch (error) {
      console.error('Error deleting user:', error);
      throw error;
    }
  }
}
