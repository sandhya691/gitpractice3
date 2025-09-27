import { Page } from '@playwright/test';

export class SearchResultsPage {
  constructor(private page: Page) {}

  async applyFilters() {
    await this.page.getByTestId("language:English-false").click();
    await this.page.waitForTimeout(3000);
    await this.page.getByTestId("productDifficultyLevel:Beginner-false").click();
    await this.page.waitForTimeout(3000);
  }

  async extractCourseDetails(count: number) {
    for (let i = 0; i < count; i++) {
      const title = await this.page.locator('//h3[@class="cds-CommonCard-title css-6ecy9b"]').nth(i).textContent();
      const hr = await this.page.locator('//div[@class="cds-CommonCard-metadata"]/..//p[@class="css-vac8rf"]').nth(i).textContent();
      const rating = await this.page.locator(".cds-RatingStat-meter").nth(i).textContent();

      console.log(`Course ${i + 1} Title: ${title ?? 'Not found'}`);
      console.log(`Course ${i + 1} Duration: ${hr ?? 'Not found'}`);
      console.log(`Course ${i + 1} Rating: ${rating ?? 'Not found'}`);
    }
  }

  async extractLanguagesAndLevels() {
    await this.page.locator('//div[@class="cds-ContextualHelp-label"]/../../../..//span[@class="cds-button-label"]').click();

    const lang = this.page.locator('//div[@class="cds-ContextualHelp-label"]/../../..//label[@class="cds-checkboxAndRadio-label"]');
    const langcount = await lang.count();
    const language = new Set<string>();

    for (let i = 0; i < langcount; i++) {
      const langName = await lang.nth(i).textContent();
      if (langName) language.add(langName.trim());
    }
    console.log("Total Languages: ",langcount);
    Array.from(language).forEach((name, index) => {
      console.log(`Language ${index + 1}: ${name}`);
    });

    const level = this.page.locator('//div[text()="Level"]/../../..//label[@class="cds-checkboxAndRadio-label"]');
    const levelcount = await level.count();
    const Level = new Set<string>();

    for (let i = 0; i < levelcount; i++) {
      const levelName = await level.nth(i).textContent();
      if (levelName) Level.add(levelName.trim());
    }
    console.log("Level Count: ",levelcount);
    Array.from(Level).forEach((name, index) => {
      console.log(`Level ${index + 1}: ${name}`);
    });
  }
}
