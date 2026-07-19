import {test, expect} from '@playwright/test';

test('Пользователь может войти в систему', async ({page}) => {
    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce')
     page.getByRole('button',{name: 'Login'}).click();

    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByText('Продукты')).toBeVisible();
}) 

// test('Неправильный логин или пароль', async ({page}) => {
//     await page.goto('https://www.saucedemo.com/');
//     await page.getByPlaceholder('Username').fill('standart_use');
//     await page.getByPlaceholder('Password').fill('secret_sauce');

//     await page.getByRole('button', {name: 'Login'}).click();

//     const errorLocator = page.locator('[data-test="error"]');
//     await expect(errorLocator).toContainText('do not match')
// })