import {test} from '@playwright/test';


test("Youtube navigation test @Youtube1",async({page})=>{
    await page.goto("https://www.youtube.com/");
    let searchBar = page.locator("input[name='search_query']");
    // <input class="ytSearchboxComponentInput yt-searchbox-input title" name="search_query" aria-controls="i0" aria-expanded="true" type="text" autocomplete="off" autocorrect="off" spellcheck="false" aria-autocomplete="list" role="combobox" placeholder="Search">
    await searchBar.fill("Lo-fi music");
    await page.keyboard.press("Enter");
    // await page.click("text=Sign in");
    await page.waitForTimeout(3000);
    await page.goBack();    

});