import { Injectable } from '@angular/core';
import axios from 'axios';
import { host } from '../utils/Backend_apis';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  async getAllCategories() {
    const query = `
      query {
        categoryQuery {
          categories {
            id
            name
            imageUrl
            menus {
              id
              name
              price
              description
              imageUrl
              categoryId
            }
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
      return response.data.data?.categoryQuery?.categories || [];
    } catch (error) {
      console.error('Error fetching categories:', error);
      return [];
    }
  }

  async createCategory(category: any) {
    const mutation = `
      mutation CreateCategory($category: CategoryInput!) {
        categoryMutation {
          createCategory(category: $category) {
            id
            name
            imageUrl
          }
        }
      }
    `;

    try {
      const response = await axios.post(
        host,
        { query: mutation, variables: { category } },
        { headers: { 'Content-Type': 'application/json' } }
      );
      return response.data.data?.categoryMutation?.createCategory;
    } catch (error) {
      console.error('Error creating category:', error);
      throw error;
    }
  }

  async updateCategory(categoryId: number, category: any) {
    const mutation = `
      mutation UpdateCategory($categoryId: Int!, $category: CategoryInput!) {
        categoryMutation {
          updateCategory(categoryId: $categoryId, category: $category) {
            id
            name
            imageUrl
          }
        }
      }
    `;

   
    const categoryInput = {
      name: category.name,
      imageurl: category.imageurl, // lowercase u for input
    };

    try {
      const response = await axios.post(
        host,
        { query: mutation, variables: { categoryId, category: categoryInput } },
        { headers: { 'Content-Type': 'application/json' } }
      );
      return response.data.data?.categoryMutation?.updateCategory;
    } catch (error) {
      console.error('Error updating category:', error);
      throw error;
    }
  }

  async deleteCategory(categoryId: number) {
    const mutation = `
      mutation DeleteCategory($categoryId: Int!) {
        categoryMutation {
          deleteCategory(categoryId: $categoryId)
        }
      }
    `;

    try {
      const response = await axios.post(
        host,
        { query: mutation, variables: { categoryId } },
        { headers: { 'Content-Type': 'application/json' } }
      );
      return response.data.data?.categoryMutation?.deleteCategory;
    } catch (error) {
      console.error('Error deleting category:', error);
      throw error;
    }
  }
}
