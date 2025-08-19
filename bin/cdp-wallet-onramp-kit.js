#!/usr/bin/env node

const { Command } = require('commander');
const { installAll } = require('../dist/commands/install-all');
const chalk = require('chalk');

const program = new Command();

program
  .name('cdp-wallet-onramp-kit')
  .description('Complete CDP Wallet & Onramp integration toolkit')
  .version('1.1.0')
  .option('-d, --dir <directory>', 'Target directory', '.')
  .option('-f, --force', 'Overwrite existing files')
  .action(async (options) => {
    // Default action - install everything
    try {
      await installAll(options);
      console.log(chalk.green('🎉 Complete CDP integration installed successfully!'));
      console.log(chalk.blue('📖 Check CDP_SETUP.md for next steps'));
    } catch (error) {
      console.error(chalk.red('❌ Installation failed:'), error);
      process.exit(1);
    }
  });

program.parse(process.argv);