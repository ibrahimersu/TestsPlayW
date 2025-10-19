    // Browser to context to page model
    // test.describe, test.beforeEach, test.afterEach
    // test.skip, test.only, test.describe.skip, test.describe.only
    // test.setTimeout, test.slow
    // test.info(), test.fail(), test.fixme()
    // test.extend
    // Fixtures: page, context, browser, request, response, workerInfo, baseURL
    //÷ --- IGNORE ---
// import { test, expect } from '@playwright/test';

// test('has title', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Expect a title "to contain" a substring.
//   await expect(page).toHaveTitle(/Playwright/);
// });

// test('get started link', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// }); 



// const{test}=require('@playwright/test')
// or 
import {test} from '@playwright/test';

// No need to setup browser and context and page
// Playwright will do it for you
// Each test will get a new page
// Tests are independent from each other
// Tests can run in parallel
// Each test will run in a new browser context
// Each test will run in a new incognito browser context
// Each test will run in a new browser instance
// Each test will run in a new browser instance with a new user profile
// Each test will run in a new browser instance with a new user profile and no cookies
// page fixture is used to interact with the web page
// context fixture is used to interact with the browser context
// browser fixture is used to interact with the browser
test("Google navigation test @Google",async({page})=>{
    // await is used to wait for the promise to resolve
    await page.goto('https://www.google.com/')
    // <textarea jsname="yZiJbe" class="gLFyf" aria-controls="Alh6id" aria-owns="Alh6id" autofocus="" title="Search" value="" aria-label="Search" placeholder="" aria-autocomplete="both" aria-expanded="true" aria-haspopup="false" autocapitalize="off" autocomplete="off" autocorrect="off" id="APjFqb" maxlength="2048" name="q" role="combobox" rows="1" spellcheck="false" data-ved="0ahUKEwiUvee-vN6PAxXEDTQIHVl_Lu8Q39UDCA8" aria-activedescendant="" style=""></textarea>
    let searchBar = page.locator('textarea[name="q"]');
    await searchBar.fill("Playwright");
    // searchBar.type("Playwright");
    // difference between fill and type
    // fill will clear the input field and then type the text
    // type will type the text without clearing the input field
    await page.waitForTimeout(2000);
    await searchBar.press('Enter');

}
);

test("Youtube navigation test @Youtube",async({page})=>{
    // await is used to wait for the promise to resolve
    await page.goto('https://www.youtube.com/')
}
);