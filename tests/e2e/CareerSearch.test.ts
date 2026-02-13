import { test, expect } from '@playwright/test';

test('Career search functionality test', async ({ page }) => {
    // Maximize the browser window
    await page.setViewportSize({ width: 1920, height: 1080 });

    // Navigate to EPAM site
    await page.goto('https://www.epam.com/');

    // Click on the 'Careers' tab
    await page.locator('text=Careers').click();

    // Click on the 'Start your search here' button
    await page.locator('text=Start your search here').click();

    // Type 'QA' as the search keyword
    await page.fill('input[placeholder="Keyword or Job ID"]', 'QA');

    // Select 'Ukraine' as the country
    await page.selectOption('select[placeholder="Location"]', { label: 'Ukraine' });

    // Click the 'Search' button
    await page.locator('text=Search').click();

    // Assertions could be added here to verify search results

    // Close the browser
    await page.close();
});