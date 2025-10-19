import {test} from '@playwright/test';

test("Google navigation test @GoogleLocator",async({page})=>{
// Most commonly used Locator methods 
// page.locator("locator") --> returns a locator object
// locator.click() --> clicks on the element
// locator.fill("text") --> fills the input field with the text
// locator.press("key") --> presses the key
// locator.check() --> checks the checkbox
// locator.uncheck() --> unchecks the checkbox
// locator.selectOption("value") --> selects the option from the dropdown
// locator.getAttribute("attribute") --> gets the attribute value of the element
// locator.textContent() --> gets the text content of the element
// locator.innerText() --> gets the inner text of the element
// locator.innerHTML() --> gets the inner HTML of the element
// locator.count() --> gets the count of elements matching the locator
// locator.first() --> gets the first element matching the locator
// locator.last() --> gets the last element matching the locator    


    // await is used to wait for the promise to resolve
    await page.goto('https://www.google.ca/')
    // <textarea jsname="yZiJbe" class="gLFyf" aria-controls="Alh6id" aria-owns="Alh6id" autofocus="" title="Search" value="" aria-label="Search" placeholder="" aria-autocomplete="both" aria-expanded="true" aria-haspopup="false" autocapitalize="off" autocomplete="off" autocorrect="off" id="APjFqb" maxlength="2048" name="q" role="combobox" rows="1" spellcheck="false" data-ved="0ahUKEwiUvee-vN6PAxEDTQIHVl_Lu8Q39UDCA8" aria-activedescendant="" style=""></textarea>
    let searchBar = page.locator("//textarea[@title='Search']");
    let searchBar2 = page.$$("//textarea[@title='Search']");

    // locator vs $$
    // locator is used to find a single element
    // $$ is used to find multiple elements


    await searchBar.fill("Playwright");
    await searchBar.press('Enter');
    await page.waitForTimeout(2000);


}
);