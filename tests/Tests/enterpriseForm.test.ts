import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { FormPage } from '../pages/FormPage';

test('Enterprise Form Validation', async ({ page }) => {
  const home = new HomePage(page);
  const form = new FormPage(page);

  await home.navigate();
  await home.scrollToBottom();
  await home.clickForEnterprise();
  await form.fillForm();
  await form.submitFormAndCaptureError();
  
});
