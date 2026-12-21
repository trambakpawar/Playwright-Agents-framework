import { execFileSync } from 'node:child_process';

execFileSync('allure', ['generate', 'allure-results', '--clean', '--output', 'allure-report'], {
  stdio: 'inherit',
});
