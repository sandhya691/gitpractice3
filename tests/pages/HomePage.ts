import { Page } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async navigate() {
    await this.page.goto('https://www.coursera.org');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async searchCourse(courseName: string) {
    await this.page.locator('#search-autocomplete-input').fill(courseName);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(3000);
  }

  async scrollToBottom() {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await this.page.waitForTimeout(3000);
  }

  async clickForEnterprise() {
    await this.page.click('text=For Enterprise');
  }
}
