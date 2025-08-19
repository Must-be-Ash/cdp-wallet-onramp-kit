// Package library exports - utilities only (components shipped as source)

// Re-export utilities from lib
export * from './lib';

// Re-export validation utilities  
export {
  sessionTokenSchema,
  onrampUrlSchema,
  validateRequest,
  createErrorResponse
} from './lib/validation';

// Re-export environment validation
export {
  validateCDPEnvironment,
  validateProjectStructure,
  isEnvironmentReady
} from './lib/environment-validation';

// Re-export authentication utilities
export {
  generateJWT,
  createSessionToken,
  generateOnrampUrl,
  GUEST_CHECKOUT_LIMITS,
  SUPPORTED_NETWORKS,
  SUPPORTED_ASSETS
} from './lib/cdp-auth';