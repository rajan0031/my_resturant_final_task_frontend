import { Injectable } from '@angular/core';
import axios from 'axios';
import { host } from '../utils/Backend_apis';

@Injectable({
  providedIn: 'root',
})
export class MenuandCategoryService {
  async getAllMenus(): Promise<any[]> {
    const query = `
      query {
        menuQuery {
          menus {
            id
            name
            description
            categoryId
            price
            imageUrl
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

      if (response.data.errors) {
        console.error('Menu fetch error:', response.data.errors);
        throw new Error(response.data.errors[0].message);
      }
      console.log(response.data.data.menuQuery.menus);
      return response.data.data.menuQuery.menus || [];
    } catch (error) {
      console.error('Network/Server error:', error);
      throw error;
    }
  }

  async createMenu(menu: { name: string; description?: string; price: number; categoryId: number }): Promise<any> {
    console.log("finction called");
    const mutation = `
      mutation CreateMenu($menu: MenuInput!) {
        menuMutation {
          createMenu(menu: $menu) {
            id
            name
            description
            price
            categoryId
          }
        }
      }
    `;

    try {
      const response = await axios.post(
        host,
        { query: mutation, variables: { menu } },
        { headers: { 'Content-Type': 'application/json' } }
      );

      if (response.data.errors) {
        console.error('Menu create error:', response.data.errors);
        throw new Error(response.data.errors[0].message);
      }
      console.log('Menu created:', response.data.data.menuMutation.createMenu);
      return response.data.data.menuMutation.createMenu;
    } catch (error) {
      console.error('Network/Server error:', error);
      throw error;
    }
  }

  async updateMenu(menuId: number, menu: { name?: string; price?: number; description?: string; categoryId?: number }): Promise<any> {
    const mutation = `
      mutation UpdateMenu($menuId: Int!, $menu: MenuInput!) {
        menuMutation {
          updateMenu(menuId: $menuId, menu: $menu) {
            id
            name
            price
            description
            categoryId
          }
        }
      }
    `;

    try {
      const response = await axios.post(
        host,
        { query: mutation, variables: { menuId, menu } },
        { headers: { 'Content-Type': 'application/json' } }
      );

      if (response.data.errors) {
        console.error('Menu update error:', response.data.errors);
        throw new Error(response.data.errors[0].message);
      }
      console.log('Menu updated:', response.data.data.menuMutation.updateMenu);
      return response.data.data.menuMutation.updateMenu;
    } catch (error) {
      console.error('Network/Server error:', error);
      throw error;
    }
  }
}
