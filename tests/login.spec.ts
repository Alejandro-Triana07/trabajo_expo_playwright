import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Flujo de Login', () => {

  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('Debe ingresar correctamente con credenciales válidas', async () => {
    await loginPage.login('tomsmith', 'SuperSecretPassword!');
    await expect(loginPage.page).toHaveURL(
      'https://the-internet.herokuapp.com/secure'
    );
    await expect(loginPage.successMessage).toBeVisible();
    await expect(loginPage.successMessage).toContainText(
      'You logged into a secure area!'
    );
  });

  test('Debe mostrar error con contraseña incorrecta', async () => {
    await loginPage.login('tomsmith', 'contraseña_incorrecta');
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(
      'Your password is invalid!'
    );
  });

  test('Debe mostrar error con usuario incorrecto', async () => {
    await loginPage.login('usuario_falso', 'SuperSecretPassword!');
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(
      'Your username is invalid!'
    );
  });

});