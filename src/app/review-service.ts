import { Injectable } from '@angular/core';
import axios from 'axios';
import { host } from '../utils/Backend_apis';

@Injectable({
  providedIn: 'root',
})
export class ReviewService {
  async getAllReviews() {
    const query = `
      query {
        reviewQuery {
          getallllreviews {
            id
            menuId
            description
            ratting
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
      return response.data.data?.reviewQuery?.getallllreviews || [];
    } catch (error) {
      console.error('Error fetching reviews:', error);
      return [];
    }
  }

  async getReviewById(id: number) {
    const query = `
      query GetReviewById($id: Int!) {
        reviewQuery {
          getreviewbyid(id: $id) {
            id
            menuId
            description
            ratting
          }
        }
      }
    `;
    try {
      const response = await axios.post(
        host,
        { query, variables: { id } },
        { headers: { 'Content-Type': 'application/json' } }
      );
      return response.data.data?.reviewQuery?.getreviewbyid;
    } catch (error) {
      console.error('Error fetching review by id:', error);
      return null;
    }
  }

  async getReviewsByMenuId(menuId: number) {
    const query = `
      query GetReviewsByMenuId($menuId: Int!) {
        reviewQuery {
          getallreviewbymenuid(menuId: $menuId) {
            id
            userId
            menuId
            description
            ratting
          }
        }
      }
    `;
    try {
      const response = await axios.post(
        host,
        { query, variables: { menuId } },
        { headers: { 'Content-Type': 'application/json' } }
      );
      return response.data.data?.reviewQuery?.getallreviewbymenuid || [];
    } catch (error) {
      console.error('Error fetching reviews by menuId:', error);
      return [];
    }
  }

  async addReview(review: any) {
    const mutation = `
      mutation AddReview($review: ReviewInput!) {
        reviewmutation {
          addreview(review: $review) {
            id
            userId
            menuId
            description
            ratting
          }
        }
      }
    `;
    try {
      const response = await axios.post(
        host,
        { query: mutation, variables: { review } },
        { headers: { 'Content-Type': 'application/json' } }
      );
      return response.data.data?.reviewmutation?.addreview;
    } catch (error) {
      console.error('Error adding review:', error);
      throw error;
    }
  }
}
