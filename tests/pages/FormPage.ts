import { Page } from '@playwright/test';

export class FormPage {
  constructor(private page: Page) {}

  async fillForm() {
    await this.page.getByPlaceholder("First Name").fill("Sowji");
    await this.page.getByPlaceholder("Last Name").fill("Donkada");
    await this.page.getByPlaceholder("Phone Number").fill("9876543210");

    await this.page.selectOption('select#rentalField9', 'College/University');
    await this.page.selectOption('select#Institution_Type__c','University/4 Year College');
    await this.page.fill('#Company','XYZ');
    await this.page.selectOption('select#Employee_Range__c', '501-1000');
    await this.page.selectOption('select#C4C_Job_Title__c','Student');
    await this.page.selectOption('#Department','Continuing Education');
    await this.page.selectOption('select#What_the_lead_asked_for_on_the_website__c','Courses for myself');
    await this.page.selectOption('select#Country', 'India');
    await this.page.selectOption("#State",'Andhra Pradesh');
  }

  async submitFormAndCaptureError() {
    await this.page.locator('//button[text()="Submit"]').scrollIntoViewIfNeeded();
    await this.page.click('//button[text()="Submit"]');
    const errorElement = await this.page.waitForSelector('#ValidMsgEmail', { state: 'visible' });
    const errorMessage = await errorElement.textContent();
    console.log('Captured Error Message:', errorMessage);
    
    
  }
}
