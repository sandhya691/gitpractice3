import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchResultsPage } from '../pages/SearchResultsPage';

test('Extract Web Development Courses', async ({ page }) => {
  const home = new HomePage(page);
  const results = new SearchResultsPage(page);

  await home.navigate();
  await home.searchCourse('Web Development');
  await results.applyFilters();
  await results.extractCourseDetails(2);
});
