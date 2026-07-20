import {test, expect} from '@playwright/test'

test.describe('Каталог товаров SauceDemo', () => {
    test.beforeEach(async ({page}) => {
        await page.goto('https://www.saucedemo.com/')

        await page.getByPlaceholder('Username').fill('standard_user')
        await page.getByPlaceholder('Password').fill('secret_sauce')

        await page.getByRole('button', {name: 'Login'}).click()

        await expect(page).toHaveURL(/inventory/);
    });

    test('на странице отображается ровно 6 товаров', async ({page}) => {
        await expect(page.locator('.inventory_item')).toHaveCount(6)
    })

    test('название товара', async ({page}) => {
       const backpakCard = (page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'}))
        await expect(backpakCard).toBeVisible()
        await expect(backpakCard.locator('.inventory_item_price')).toHaveText('$29.99')
    })

    test('добавление товара в корзину и отмена этого действия', async ({page}) => {
        const backpackCard = (page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'}))
        await backpackCard.getByRole('button', {name: 'Add to cart'}).click();
        await expect(page.locator('.shopping_cart_badge')).toHaveText('1')
        await expect(backpackCard.getByRole('button', {name: 'Remove'})).toBeVisible()
    })

    test('добавление двух товаров в корзину и проверка',async ({page}) => {
        const firstItem = (page.locator('.inventory_item').filter({hasText: 'Bolt T-Shirt'}))
        await expect(firstItem).toBeVisible()
        await firstItem.getByRole('button', {name: 'Add to cart'}).click()
        
        const secondItem = (page.locator('.inventory_item').filter({hasText: 'Jacket'}))
        await expect(secondItem).toBeVisible()
        await secondItem.getByRole('button', {name: 'Add to cart'}).click()
        
        await expect(page.locator('.shopping_cart_badge')).toHaveText('2')
        await page.locator('.shopping_cart_link').click();
        await expect(page.locator('.cart_item')).toHaveCount(2)

        await expect(page.locator('.inventory_item_name')).toContainText(['Bolt T-Shirt', 'Jacket'])
    })

    test('проверка сортировке по возрастанию цены', async ({page}) => {
        await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
        const firstItem = await page.locator('.inventory_item').first()
        await expect(firstItem.locator('.inventory_item_price')).toHaveText('$7.99');
    })

    test('полный сценарий покупки', async ({page}) => {
        const item = (page.locator('.inventory_item').filter({hasText: 'Onesie'}))
        await expect(item).toBeVisible()
        await item.getByRole('button', {name: 'Add to cart'}).click()
        
        await page.locator('.shopping_cart_link').click()

        await page.getByRole('button', {name: 'Checkout'}).click()

        await page.getByPlaceholder('First name').fill('Саид')
        await page.getByPlaceholder('Last name').fill('Барахоев')
        await page.getByPlaceholder('Zip/Postal code').fill('1234')
        await page.getByRole('button', {name: 'Continue'}).click()
        await page.getByRole('button', {name: 'Finish'}).click()
        await expect (page.locator('.complete-header')).toHaveText('Thank you for your order!')
    })
})

    test('Проверка на падение тестов', async({page}) => {
    await page.goto('https://www.saucedemo.com/')

        await page.getByPlaceholder('Username').fill('problem_user')
        await page.getByPlaceholder('Password').fill('secret_sauce')

        await page.getByRole('button', {name: 'Login'}).click()

        await expect(page).toHaveURL(/inventory/);

        const backpack = page.locator('.inventory_item').filter({hasText: 'Backpack'});
        await backpack.getByRole('button', {name: 'Add to cart'}).click();
        
        await expect(backpack.getByRole('button', {name: 'Remove'})).toBeVisible()

        await backpack.getByRole('button', {name: 'Remove'}).click()

        await expect(backpack.getByRole('button', {name: 'Add to cart'})).toBeVisible()
})