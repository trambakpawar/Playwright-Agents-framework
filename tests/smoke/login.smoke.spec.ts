import { test, expect } from '../../src/fixtures/base.fixture.js';
import { UserFactory } from '../../src/factories/UserFactory.js';

test('a rejected login displays a validation message', async ({ page, pages }) => {
  await page.setContent(`
    <form>
      <label for="email">Email</label>
      <input id="email" name="email" type="email" />
      <label for="password">Password</label>
      <input id="password" name="password" type="password" />
      <button type="submit">Sign in</button>
      <p role="alert" hidden></p>
    </form>
    <script>
      document.querySelector('form').addEventListener('submit', (event) => {
        event.preventDefault();
        const alert = document.querySelector('[role="alert"]');
        alert.hidden = false;
        alert.textContent = 'Invalid email or password';
      });
    </script>
  `);

  const loginPage = pages.login();
  await loginPage.login({
    email: UserFactory.create().email,
    password: 'safe-test-password',
  });

  await expect(loginPage.errorMessage).toHaveText('Invalid email or password');
});
