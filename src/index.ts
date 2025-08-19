#!/usr/bin/env node

import { Command } from 'commander';
import { setupDocs } from './commands/setup-docs';
import { initProject } from './commands/init-project';
import { installAll } from './commands/install-all';
import { validateEnvironment } from './commands/validate-environment';
import chalk from 'chalk';

const program = new Command();

program
  .name('cdp-wallet-onramp-kit')
  .description('Complete toolkit for CDP Embedded Wallets and Onramp integration')
  .version('1.0.2');

program
  .command('setup')
  .description('Set up documentation and templates in your project')
  .option('-d, --dir <directory>', 'Target directory', './doc')
  .option('-f, --force', 'Overwrite existing files')
  .action(async (options) => {
    try {
      await setupDocs(options);
      console.log(chalk.green('✅ CDP Wallet & Onramp documentation setup complete!'));
      console.log(chalk.blue('📚 Check the ./doc directory for comprehensive guides'));
    } catch (error) {
      console.error(chalk.red('❌ Setup failed:'), error);
      process.exit(1);
    }
  });

program
  .command('init')
  .description('Initialize a new project with CDP Wallet & Onramp integration')
  .option('-t, --template <template>', 'Template type (basic|complete)', 'basic')
  .option('-d, --dir <directory>', 'Target directory', '.')
  .action(async (options) => {
    try {
      await initProject(options);
      console.log(chalk.green('✅ CDP project initialized successfully!'));
      console.log(chalk.blue('🚀 Run npm install to install dependencies'));
    } catch (error) {
      console.error(chalk.red('❌ Initialization failed:'), error);
      process.exit(1);
    }
  });

program
  .command('install')
  .description('Install complete CDP integration - docs, components, API routes, and dependencies')
  .option('-d, --dir <directory>', 'Target directory', '.')
  .option('-f, --force', 'Overwrite existing files')
  .action(async (options) => {
    try {
      await installAll(options);
      console.log(chalk.green('🎉 Complete CDP integration installed successfully!'));
      console.log(chalk.blue('📖 Check CDP_SETUP.md for next steps'));
    } catch (error) {
      console.error(chalk.red('❌ Installation failed:'), error);
      process.exit(1);
    }
  });

program
  .command('validate')
  .description('Validate CDP environment configuration')
  .option('-v, --verbose', 'Show detailed debug information')
  .action(async (options) => {
    try {
      await validateEnvironment(options);
    } catch (error) {
      console.error(chalk.red('❌ Validation command failed:'), error);
      process.exit(1);
    }
  });

program.parse(process.argv);