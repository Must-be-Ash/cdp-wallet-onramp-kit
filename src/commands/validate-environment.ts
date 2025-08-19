import chalk from 'chalk';
import { validateCDPEnvironment, formatValidationResults } from '../lib/environment-validation';

export interface ValidateOptions {
  verbose?: boolean;
}

export async function validateEnvironment(options: ValidateOptions = {}) {
  const { verbose = false } = options;
  
  console.log(chalk.blue('🔍 Validating CDP Environment...'));
  console.log('');
  
  try {
    const status = validateCDPEnvironment();
    const report = formatValidationResults(status);
    
    console.log(report);
    
    if (status.overall.isValid) {
      console.log('');
      console.log(chalk.green('🎉 Environment validation passed! You are ready to use CDP components.'));
      process.exit(0);
    } else {
      console.log('');
      console.log(chalk.red('❌ Environment validation failed. Please fix the issues above.'));
      
      if (verbose) {
        console.log('');
        console.log(chalk.cyan('Debug Information:'));
        console.log('- Current directory:', process.cwd());
        console.log('- Node version:', process.version);
        console.log('- Environment variables found:', Object.keys(process.env).filter(key => 
          key.includes('CDP') || key.includes('NEXT')
        ).length);
      }
      
      process.exit(1);
    }
    
  } catch (error) {
    console.error(chalk.red('❌ Validation failed with error:'));
    console.error(error);
    process.exit(1);
  }
}