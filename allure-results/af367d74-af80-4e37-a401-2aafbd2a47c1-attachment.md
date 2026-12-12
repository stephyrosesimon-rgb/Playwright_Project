# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.js >> Login with valid Credentials
- Location: tests\login.spec.js:4:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  locator('#nameofuser')
Expected: "welcomeStephyRose"
Received: "Welcome StephyRose"
Timeout:  5000ms

Call log:
  - Expect "toHaveText" locator('#nameofuser') with timeout 5000ms
  - waiting for locator('#nameofuser')
    14 × locator resolved to <a href="#" id="nameofuser" class="nav-link">Welcome StephyRose</a>
       - unexpected value "Welcome StephyRose"

```

```yaml
- link "Welcome StephyRose":
  - /url: "#"
```

# Test source

```ts
  1  | import {expect} from '@playwright/test'
  2  | export class Login
  3  | {
  4  |     constructor(page)
  5  |     {
  6  |         this.page=page
  7  |         this.login=page.locator('#login2')
  8  |         this.username=page.locator('#loginusername')
  9  |         this.password=page.locator('#loginpassword')
  10 |         this.loginbutton=page.locator('//button[text()="Log in"]')
  11 |         this.welcomemessage=page.locator('#nameofuser')
  12 |         this.logout=page.locator('#logout2')
  13 | 
  14 |     }
  15 |     async navigatetoapplication()
  16 |     {
  17 |         await this.page.goto('https://www.demoblaze.com/')
  18 |     }
  19 |     async applicationassertion()
  20 |     {
  21 |         await expect(this.page).toHaveTitle('STORE')
  22 |     }
  23 |     async logindata(usernamevalue,passwordvalue)
  24 |     {
  25 |         await this.login.click()
  26 |         await this.username.fill(usernamevalue)
  27 |         await this.password.fill(passwordvalue)
  28 |         await this.loginbutton.click()
  29 |     }
  30 |     async loginassertion(usernamevalue)
  31 |     {
  32 |         await expect(this.welcomemessage).toBeVisible()
> 33 |         await expect(this.welcomemessage).toHaveText('welcome'+usernamevalue)
     |                                           ^ Error: expect(locator).toHaveText(expected) failed
  34 |         await expect(this.logout).toBeVisible()
  35 |         await expect(this.login).toBeHidden()
  36 |     }
  37 | }
```