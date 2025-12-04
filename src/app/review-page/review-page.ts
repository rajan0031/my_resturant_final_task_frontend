import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReviewService } from '../review-service';
@Component({
  selector: 'app-review-page',
  imports: [CommonModule, FormsModule],
  templateUrl: './review-page.html',
  styleUrls: ['./review-page.css'],
})
export class ReviewPage implements OnInit {
  reviews: any[] = [];
  newReview: any;
  reviewId!: number;
  singleReview: any = null;

  constructor(private reviewService: ReviewService) {
    this.reviewId = history.state.id; // optional navigation state
    console.log('Received id:', this.reviewId);
    this.newReview = { userid: 0, menuId: this.reviewId, description: '', ratting: 0 };
  }

  async ngOnInit() {


    this.reviews = await this.reviewService.getReviewsByMenuId(this.reviewId);

    if (this.reviewId) {
      this.singleReview = await this.reviewService.getReviewsByMenuId(this.reviewId);
    }
  }

  async addReview() {
    try {
      const created = await this.reviewService.addReview(this.newReview);
      alert(`Review added with id ${created.id}`);
      this.reviews = await this.reviewService.getReviewsByMenuId(this.reviewId);
      this.newReview = { userid: 0, menuId: 0, description: '', ratting: 0 };
    } catch {
      alert('Failed to add review.');
    }
  }

  async loadReviewsByMenu(menuId: number) {
    this.reviews = await this.reviewService.getReviewsByMenuId(this.reviewId);
  }
}
