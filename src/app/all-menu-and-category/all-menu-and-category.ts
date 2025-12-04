import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MenuandCategoryService } from '../menuand-category-service';
import axios from 'axios';
import { host } from '../../utils/Backend_apis';
@Component({
  selector: 'app-all-menu-and-category',
  imports: [CommonModule, FormsModule],
  templateUrl: './all-menu-and-category.html',
  styleUrls: ['./all-menu-and-category.css'],
})
export class AllMenuAndCategory {
  menus: any[] = [];
  newMenu = { name: '', description: '', price: 0, categoryId: 0 };

  // holds the menu being edited
  editMenuData: any = null;

  constructor(
    private router: Router,
    private menuService: MenuandCategoryService
  ) { }

  async ngOnInit() {
    await this.loadMenus();
  }

  async loadMenus() {
    try {
      this.menus = await this.menuService.getAllMenus();
      console.log('Menus:', this.menus);
    } catch (error: any) {
      alert('Failed to fetch menus: ' + error.message);
    }
  }

  async createMenu() {
    console.log("button clicked....")
    try {
      const created = await this.menuService.createMenu(this.newMenu);
      alert(`Menu created: ${created.name}`);
      this.newMenu = { name: '', description: '', price: 0, categoryId: 0 };
      await this.loadMenus();
    } catch (error: any) {
      alert('Failed to create menu: ' + error.message);
    }
  }

  // open prefilled edit form
  openEditForm(menu: any) {
    this.editMenuData = { ...menu }; // clone menu into edit form
  }

  // update menu with whatever user changed in the form
  async updateMenu() {
    try {
      const updated = await this.menuService.updateMenu(this.editMenuData.id, {
        name: this.editMenuData.name,
        price: this.editMenuData.price,
        description: this.editMenuData.description,
        categoryId: this.editMenuData.categoryId
      });
      alert(`Menu updated: ${updated.name} - ₹${updated.price}`);
      this.editMenuData = null; // close form
      await this.loadMenus();
    } catch (error: any) {
      alert('Failed to update menu: ' + error.message);
    }
  }

  cancelEdit() {
    this.editMenuData = null;
  }


  async deleteMenu(menuId: number) {
    const mutation = `
        mutation DeleteMenu($menuId: Int!) {
          menuMutation {
            deleteMenu(menuId: $menuId)
          }
        }
      `;

    try {
      const response = await axios.post(host, {
        query: mutation,
        variables: { menuId }
      }, { headers: { 'Content-Type': 'application/json' } });

      if (response.data.errors) {
        alert('Failed: ' + response.data.errors[0].message);
      } else {
        alert(response.data.data?.menuMutation?.deleteMenu);
        this.menus = await this.menuService.getAllMenus();
      }
    } catch (error) {
      console.error('Network/Server error:', error);
      alert('Failed to delete menu. Check console for details.');
    }
  }
}
