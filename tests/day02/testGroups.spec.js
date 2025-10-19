import{test} from '@playwright/test';

// Grouping tests using test.describe
// You can group tests using test.describe
// You can nest test.describe
// You can use test.beforeEach and test.afterEach inside test.describe
// You can use test.beforeAll and test.afterAll inside test.describe
// You can use test.skip and test.only inside test.describe
// You can use test.fixme inside test.describe
// You can use test.slow inside test.describe
test.describe("Group 1",()=>{
    test.beforeAll(async()=>{
        console.log("This is before all tests in Group 1");
    });

    test.afterAll(async()=>{
        console.log("This is after all tests in Group 1");
    });
    
    test.beforeEach(async()=>{
        console.log("This is before each test in Group 1");
    });
    test.afterEach(async()=>{
        console.log("This is after each test in Group 1");
    });

    test("Test 1 @G1T1",async({page})=>{
        await page.goto("https://www.google.com/");
        await page.waitForTimeout(2000);
    });

    test("Test 2 @G1T2",async({page})=>{
        await page.goto("https://www.youtube.com/");
        await page.waitForTimeout(2000);
    });
});

test.describe("Group 2 - CYDEO",()=>{

    test.beforeAll(async()=>{
        console.log("This is before all tests in Group 2");
    });

    test.afterAll(async()=>{
        console.log("This is after all tests in Group 2");
    });
    
    test.beforeEach(async({ page })=>{
        await page.goto("https://practice.cydeo.com/");
        console.log("This is before each test in Group 2");
    });

    test.afterEach(async({ page })=>{
        await page.waitForTimeout(2000);
        console.log("This is after each test in Group 2");
    });

    test("Test 1 - title check @G2T3",async({page})=>{
        console.log(await page.title());
    });

    test("Test 2 - url check @G2T4",async({page})=>{
        console.log(await page.url());
    });
});

// You can run a specific group using the command line
// npx playwright test --grep @G1
// npx playwright test --grep @G2
// You can run a specific test using the command line
// npx playwright test --grep @G1T1
// npx playwright test --grep @G2T4
// You can run a specific test using the command line with quotes
// npx playwright test --grep "@G1T1"
// npx playwright test --grep "@G2T4"

// You can run a specific group or test using the command line with --grep-invert to run all tests except the specified group or test
// npx playwright test --grep-invert @G1
// npx playwright test --grep-invert @G2
// npx playwright test --grep-invert @G1T1
// npx playwright test --grep-invert @G2T4

// You can also combine multiple tags using | (or) and & (and)
// npx playwright test --grep "@G1|@G2" // runs all tests in Group 1 and Group 2
// npx playwright test --grep "@G1&@G1T1" // runs only Test 1 in Group 1
// npx playwright

test.describe("Test Group", () => {

  test.beforeEach(async () => {
    console.log("Before Each test case");
  });

  test.afterEach(async () => {
    console.log("After each test case");
  });

  test("Test Case 1", async ({}) => {});

  test("Test Case 2", async ({}) => {});

  test("Test Case 3", async ({ }) => { });
  
});