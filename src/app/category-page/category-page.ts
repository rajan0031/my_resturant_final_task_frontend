import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../category-service';

@Component({
  selector: 'app-category-page',
  imports: [CommonModule, FormsModule],
  templateUrl: './category-page.html',
  styleUrls: ['./category-page.css'],
})
export class CategoryPage {
  categories: any[] = [];
  category = { id: null, name: '', imageurl: '' };
  selectedCategory: any = null;

  constructor(private categoryService: CategoryService) { }

  async ngOnInit() {
    this.categories = await this.categoryService.getAllCategories();
  }

  async createCategory() {
    try {
      const created = await this.categoryService.createCategory(this.category);
      alert(`Category "${created.name}" created successfully!`);
      this.categories = await this.categoryService.getAllCategories();
      this.resetForm();
    } catch {
      alert('Failed to create category.');
    }
  }

  editCategory(cat: any) {

    this.selectedCategory = { ...cat, imageurl: cat.imageUrl };
  }

  async updateCategory() {
    if (!this.selectedCategory) return;
    try {
      const updated = await this.categoryService.updateCategory(
        this.selectedCategory.id,
        this.selectedCategory
      );
      alert(`Category "${updated.name}" updated successfully!`);
      this.categories = await this.categoryService.getAllCategories();
      this.selectedCategory = null;
    } catch {
      alert('Failed to update category.');
    }
  }

  async deleteCategory(categoryId: number) {
    if (!confirm('Are you sure you want to delete this category?')) return;
    try {
      const msg = await this.categoryService.deleteCategory(categoryId);
      alert(msg);
      this.categories = await this.categoryService.getAllCategories();
    } catch {
      alert('Failed to delete category.');
    }
  }

  resetForm() {
    this.category = { id: null, name: '', imageurl: '' };
  }

  cancelEdit() {
    this.selectedCategory = null;
  }
}
