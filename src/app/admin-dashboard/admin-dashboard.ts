import { Component } from '@angular/core';
import axios from 'axios';
import { host } from '../../utils/Backend_apis';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MenuandCategoryService } from '../menuand-category-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.html',
  styleUrls: ['./admin-dashboard.css'],
})
export class AdminDashboard {
  menu = {
    id: null,
    name: '',
    price: 0,
    description: '',
    imageurl: '',
    categoryId: 0
  };



  createdMenu: any = null;
  menus: any;

  constructor(private menuandCategoryService: MenuandCategoryService, private router: Router) { }

  async ngOnInit() {
    this.menus = await this.menuandCategoryService.getAllMenus();
  }

  async createMenu() {
    const mutation = `
      mutation CreateMenu($menu: MenuInput!) {
        menuMutation {
          createMenu(menu: $menu) {
            id
            name
            price
            description
            imageUrl
            categoryId
          }
        }
      }
    `;

    try {
      const response = await axios.post(host, {
        query: mutation,
        variables: { menu: this.menu }
      }, { headers: { 'Content-Type': 'application/json' } });

      if (response.data.errors) {
        alert('Failed: ' + response.data.errors[0].message);
      } else {
        this.createdMenu = response.data.data?.menuMutation?.createMenu;
        this.menus = await this.menuandCategoryService.getAllMenus();
        alert(`Menu "${this.createdMenu.name}" created successfully!`);
        this.resetForm();
      }
    } catch (error) {
      console.error('Network/Server error:', error);
      alert('Failed to create menu. Check console for details.');
    }
  }

  async updateMenu() {
    if (!this.menu.id) {
      alert('Select a menu to edit first.');
      return;
    }

    const mutation = `
      mutation UpdateMenu($menuId: Int!, $menu: MenuInput!) {
        menuMutation {
          updateMenu(menuId: $menuId, menu: $menu) {
            id
            name
            description
            price
            imageUrl
            categoryId
          }
        }
      }
    `;


    const menuInput = {
      name: this.menu.name,
      price: this.menu.price,
      description: this.menu.description,
      imageurl: this.menu.imageurl,
      categoryId: this.menu.categoryId
    };

    try {
      const response = await axios.post(host, {
        query: mutation,
        variables: { menuId: this.menu.id, menu: menuInput }
      }, { headers: { 'Content-Type': 'application/json' } });

      if (response.data.errors) {
        alert('Failed: ' + response.data.errors[0].message);
      } else {
        const updatedMenu = response.data.data?.menuMutation?.updateMenu;
        this.menus = await this.menuandCategoryService.getAllMenus();
        alert(`Menu "${updatedMenu.name}" updated successfully!`);
        this.resetForm();
      }
    } catch (error) {
      console.error('Network/Server error:', error);
      alert('Failed to update menu. Check console for details.');
    }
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
        this.menus = await this.menuandCategoryService.getAllMenus();
      }
    } catch (error) {
      console.error('Network/Server error:', error);
      alert('Failed to delete menu. Check console for details.');
    }
  }

  editMenu(menu: any) {

    this.menu = { ...menu };
    this.menu.imageurl = menu.imageUrl; // map response field to input field
  }

  resetForm() {
    this.menu = {
      id: null,
      name: '',
      price: 0,
      description: '',
      imageurl: '',
      categoryId: 0
    };
  }



  handleUserProfile() {
    this.router.navigate(["/admindashboard/alluser"]);
  }

  handleCategory() {
    this.router.navigate(["/admindashboard/category"])
  }

  handleReview(id: number) {
    console.log("menu id", id);
    this.router.navigate(['/admindashboard/review'], { state: { id } });
  }

  handleReservation() {
    this.router.navigate(['/admindashboard/reservation']);
  }

}
