// pages/newBooking/NewBookingPage.ts
import { Page } from '@playwright/test';
import { NewBookingSearchSection } from './NewBookingSearchSection';
import { NewBookingGridSection } from './NewBookingGridSection';

export class NewBookingPage {
  readonly search: NewBookingSearchSection;
  readonly grid: NewBookingGridSection;

  constructor(page: Page) {
    this.search = new NewBookingSearchSection(page);
    this.grid = new NewBookingGridSection(page);
  }

  
}
