import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchResultsPage } from '../pages/SearchResultsPage';

test('Extract Languages and Levels for Language Learning', async ({ page }) => {
  const home = new HomePage(page);
  const results = new SearchResultsPage(page);

  await home.navigate();
  await home.searchCourse('Language learning');
  await results.extractLanguagesAndLevels();
});
