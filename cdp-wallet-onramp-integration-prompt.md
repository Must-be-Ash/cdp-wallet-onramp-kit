# Add CDP Embedded Wallets & Onramp to Existing Next.js App

**Purpose:** Comprehensive instructions for integrating [Coinbase Developer Platform (CDP) Embedded Wallets](https://docs.cdp.coinbase.com/embedded-wallets/docs) and [Onramp](https://docs.cdp.coinbase.com/onramp-offramp/docs) into an existing Next.js (App Router) application using the complete CDP Wallet & Onramp Kit.

**Scope:** All AI-generated advice or code related to CDP must follow these guardrails and utilize the provided package, components, and documentation.

**🔧 PACKAGE STATUS (v1.1.3+):** This package has been fully tested and works perfectly with Next.js projects. All critical integration issues have been resolved including hook destructuring errors, TypeScript strict mode compatibility, automatic project structure detection, and proper file placement.

---

## **STEP 1: One-Command Installation**

**SIMPLE:** Run one command to install everything:

```bash
# Install complete CDP integration (handles everything automatically)
npx cdp-wallet-onramp-kit@latest setup
```

**This automatically installs all required CDP packages:**
```bash
# These are installed automatically by the setup command:
# cdp-wallet-onramp-kit
# @coinbase/cdp-core
# @coinbase/cdp-hooks  
# @coinbase/cdp-react
# @coinbase/cdp-sdk
```

**The setup command:**
- ✅ **Detects your project structure** (src/app vs app)
- ✅ **Installs all CDP dependencies** automatically
- ✅ **Copies all components** to your components directory
- ✅ **Copies all utilities** to your lib directory  
- ✅ **Creates API routes** in your app/api directory
- ✅ **Adds comprehensive documentation**

**What you get after setup:**

**📁 For `src/app` projects:**
```
src/
├── components/
│   ├── CDPProvider.tsx           # React provider wrapper
│   ├── CDPHooksProvider.tsx      # Hooks-only provider
│   ├── WalletAuth.tsx            # Pre-built auth component
│   ├── CustomWalletAuth.tsx      # Customizable auth flow
│   ├── OnrampButton.tsx          # Simple buy button
│   ├── OnrampWidget.tsx          # Complete purchase widget
│   ├── index.ts                  # Component exports
│   └── cdp/
│       └── CDPExample.tsx        # Working example component
├── lib/
│   ├── cdp-auth.ts              # JWT & session token utilities
│   ├── validation.ts            # Request validation schemas
│   ├── environment-validation.ts # Setup validation tools
│   └── index.ts                 # Utility exports
└── app/
    └── api/
        └── onramp/
            ├── session/route.ts  # Session token API
            └── url/route.ts      # Onramp URL API
```

**📁 Plus documentation:**
- `doc/cdp/embedded-wallet/` - Complete wallet docs
- `doc/cdp/onramp-api/` - Onramp integration guides
- `doc/cdp/onramp-offramp-rest-api/` - Complete REST API docs
- `CDP_SETUP.md` - Next steps guide

**CRITICAL:** Reference these documentation files throughout the integration process for specific implementation details, troubleshooting, and best practices.

---

## **🚨 CRITICAL INSTRUCTIONS FOR AI CODING AGENTS 🚨**

### **PRE-IMPLEMENTATION REQUIREMENTS**

**BEFORE** writing any code, you **MUST** understand the available resources:

#### **📚 Documentation Structure** 
After running `npx cdp-wallet-onramp-kit setup`, you have access to:

1. **Quick Integration Guides** (read FIRST):
   - `doc/embedded-wallet-integration-prompt.md` - Complete wallet integration
   - `doc/onramp-integration-prompt.md` - Complete onramp integration

2. **Detailed Documentation**:
   - `doc/embedded-wallet/` - Complete embedded wallet documentation
     - `embedded-wallets.md` - Core wallet functionality
     - `react-components.md` - Pre-built UI components
     - `react-hooks.md` - Custom hook implementations
     - `wagmi.md` - Wagmi integration patterns
     - `cors-configuration.md` - CORS setup requirements
   - `doc/onramp-api/` - High-level onramp guides and overviews
   - `doc/onramp-offramp-rest-api/` - Complete REST API documentation

3. **Key Documentation Files**:
   - `doc/onramp-offramp-rest-api/intro.md` - JWT authentication setup
   - `doc/onramp-api/secure-init.md` - Session token requirements  
   - `doc/onramp-api/countries-and-currencies.md` - Geographic restrictions
   - `doc/onramp-api/generating-onramp-url.md` - URL generation patterns
   - `doc/onramp-offramp-rest-api/create-session-token.md` - Session token API details

#### **🧩 Available Components** (Import from `cdp-wallet-onramp-kit`)

```tsx
// Provider Components
import { CDPProvider, CDPHooksProvider } from 'cdp-wallet-onramp-kit';

// Authentication Components
import { WalletAuth, CustomWalletAuth } from 'cdp-wallet-onramp-kit';

// Onramp Components  
import { OnrampButton, OnrampWidget } from 'cdp-wallet-onramp-kit';
```

**Component Details:**
- **`CDPProvider`** - Full React components provider (recommended for most apps)
- **`CDPHooksProvider`** - Hooks-only provider for custom UIs
- **`WalletAuth`** - Simple pre-built auth button (fastest integration)
- **`CustomWalletAuth`** - Full control email/OTP flow with theming
- **`OnrampButton`** - Simple buy button (works with/without wallet connection)
- **`OnrampWidget`** - Complete purchase widget with integrated authentication

#### **🔧 Available Utilities** (Import from package exports)

```tsx
// Authentication & API
import { 
  generateJWT, 
  createSessionToken, 
  generateOnrampUrl,
  GUEST_CHECKOUT_LIMITS,
  SUPPORTED_NETWORKS,
  SUPPORTED_ASSETS 
} from 'cdp-wallet-onramp-kit/lib';

// Validation & Environment
import { 
  validateRequest, 
  sessionTokenSchema,
  onrampUrlSchema,
  validateCDPEnvironment,
  createErrorResponse 
} from 'cdp-wallet-onramp-kit/lib';
```

#### **🗂️ Available API Templates** (Copy from package)

**IMPORTANT**: The setup command detects your project structure:

For `src/app` projects (most Next.js apps):
```bash
npx cdp-wallet-onramp-kit setup
```

This generates:
- `src/app/api/onramp/session/route.ts` - Session token creation API
- `src/app/api/onramp/url/route.ts` - Onramp URL generation API  
- `src/components/cdp/CDPExample.tsx` - Working integration example

For root `app` projects:
```bash
npx cdp-wallet-onramp-kit setup --structure=app-router
```

This generates:
- `app/api/onramp/session/route.ts` - Session token creation API
- `app/api/onramp/url/route.ts` - Onramp URL generation API
- `components/cdp/CDPExample.tsx` - Working integration example

#### **📋 Ready-to-Use Hooks** (From `@coinbase/cdp-hooks`)

```tsx
// Authentication State
import { useIsInitialized, useIsSignedIn, useCurrentUser } from '@coinbase/cdp-hooks';

// Wallet Operations
import { useEvmAddress, useSignInWithEmail, useVerifyEmailOTP, useSignOut } from '@coinbase/cdp-hooks';

// Transactions
import { useSendEvmTransaction, useSignEvmMessage } from '@coinbase/cdp-hooks';
```

### **ABSOLUTE REQUIREMENTS FOR NEXT.JS**

You **MUST** follow these requirements or the implementation will **BREAK**:

1. **ALWAYS add `"use client"` directive** for any file using CDP components/hooks:
```tsx
"use client"; // MUST be the first line

// Option 1: Import from installed package
import { WalletAuth, OnrampButton } from 'cdp-wallet-onramp-kit';

// Option 2: Import from local components (after setup)
import { WalletAuth, OnrampButton } from '@/components';
```

2. **NEVER expose Secret API Keys on client** - Only use in server actions/API routes
3. **ALWAYS use provided API templates** - Don't write JWT/session token logic from scratch
4. **ALWAYS validate user location** - Check geographic restrictions before showing onramp
5. **ALWAYS use App Router structure** (`app/` directory, not `pages/`)

---

## **STEP 2: Environment Configuration**

Create or update your `.env.local` file:

```bash
# Required for both wallet and onramp
NEXT_PUBLIC_CDP_PROJECT_ID=your-project-id-here

# Required for onramp (server-side only)
CDP_API_KEY_PRIVATE_KEY=your-private-key-here
CDP_API_KEY_NAME=your-key-name-here
```

**CRITICAL SETUP STEPS:**
1. **Get Project ID**: Visit [CDP Portal](https://portal.cdp.coinbase.com)
2. **Configure CORS**: Add your domains at [CORS Settings](https://portal.cdp.coinbase.com/products/embedded-wallets/cors)
3. **Create API Keys**: For onramp functionality (see `doc/cdp/onramp/onramp/intro.md`)
4. **Enable Secure Init**: Toggle in CDP Portal (see `doc/cdp/onramp/onramp/secure-init.md`)

---

## **STEP 3: Quick Integration Patterns**

### **Pattern A: Simple Wallet + Onramp (Recommended)**

```tsx
"use client";

import { CDPProvider, WalletAuth, OnrampButton } from 'cdp-wallet-onramp-kit';
import { useEvmAddress } from '@coinbase/cdp-hooks';

const cdpConfig = {
  projectId: process.env.NEXT_PUBLIC_CDP_PROJECT_ID!,
  debugging: process.env.NODE_ENV === 'development',
};

const appConfig = {
  name: "My App",
  logoUrl: "/logo.png",
};

function WalletSection() {
  const evmAddress = useEvmAddress();

  return (
    <div className="space-y-4">
      <WalletAuth />
      {evmAddress && (
        <OnrampButton
          walletAddress={evmAddress || undefined}
          assets={['USDC', 'ETH']}
          defaultAsset="USDC"
          presetFiatAmount={50}
        >
          Buy $50 USDC
        </OnrampButton>
      )}
    </div>
  );
}

export default function App() {
  return (
    <CDPProvider config={cdpConfig} app={appConfig}>
      <WalletSection />
    </CDPProvider>
  );
}
```

### **Pattern B: Complete Onramp Widget**

```tsx
"use client";

import { CDPProvider, OnrampWidget } from 'cdp-wallet-onramp-kit';

export default function BuyPage() {
  return (
    <CDPProvider config={cdpConfig} app={appConfig}>
      <OnrampWidget
        title="Buy Crypto"
        description="Purchase cryptocurrency with your credit card"
        presetAmounts={[10, 25, 50, 100]}
        presetFiatAmount={50}
        theme="dark"
      />
    </CDPProvider>
  );
}
```

### **Pattern C: Guest Checkout (No Wallet Required)**

```tsx
"use client";

import { OnrampButton } from 'cdp-wallet-onramp-kit';

export default function GuestCheckout() {
  return (
    <OnrampButton
      assets={['USDC', 'ETH']}
      defaultAsset="USDC"
      presetFiatAmount={25}
    >
      Buy $25 USDC (Guest)
    </OnrampButton>
  );
}
```

### **Pattern D: Custom Authentication Flow**

```tsx
"use client";

import { CDPHooksProvider, CustomWalletAuth } from 'cdp-wallet-onramp-kit';

export default function CustomAuth() {
  return (
    <CDPHooksProvider config={cdpConfig}>
      <CustomWalletAuth 
        theme="dark"
        showDebugInfo={true}
        onSignedIn={(user, address) => {
          console.log('User signed in:', user, address);
        }}
      />
    </CDPHooksProvider>
  );
}
```

---

## **STEP 4: API Routes (Already Created!)**

**✅ Good news!** If you ran the setup command in Step 1, your API routes are already created and ready to use.

**Your API routes are located at:**
- `src/app/api/onramp/session/route.ts` - Session token creation API
- `src/app/api/onramp/url/route.ts` - Onramp URL generation API

**Available endpoints:**
- `POST /api/onramp/session` - Create session tokens
- `POST /api/onramp/url` - Generate onramp URLs

These API routes handle:
- ✅ JWT authentication
- ✅ Session token creation  
- ✅ Error handling and validation
- ✅ Environment variable checks
- ✅ Guest checkout support

---

## **STEP 5: Advanced Usage**

### **Using Utilities Directly**

```tsx
// In API routes or server actions
import { generateJWT, createSessionToken } from 'cdp-wallet-onramp-kit/lib';

export async function createOnrampSession(walletAddress: string) {
  const jwt = await generateJWT();
  const sessionToken = await createSessionToken(jwt, {
    addresses: [{ address: walletAddress, blockchains: ['base'] }],
    assets: ['USDC', 'ETH']
  });
  return sessionToken;
}
```

### **Custom Validation**

```tsx
import { validateRequest, sessionTokenSchema } from 'cdp-wallet-onramp-kit/lib';

// In API routes
const validatedData = validateRequest(sessionTokenSchema, requestBody);
```

### **Error Handling**

```tsx
import { createErrorResponse, validateCDPEnvironment } from 'cdp-wallet-onramp-kit/lib';

// Check environment
const envCheck = validateCDPEnvironment();
if (!envCheck.isValid) {
  return NextResponse.json(
    createErrorResponse('Environment validation failed', { 
      issues: envCheck.issues,
      suggestions: envCheck.suggestions 
    }),
    { status: 500 }
  );
}
```

---

## **STEP 6: Testing and Verification**

### **Development Testing**

1. **Validate your setup first:**
```bash
npx cdp-wallet-onramp-kit validate
```

2. **Start your development server:**
```bash
npm run dev
```

3. **Test the integration:**
   - Sign in with email + OTP flow
   - Test guest checkout (no wallet required) 
   - Verify onramp opens with correct parameters
   - Check console for errors

4. **Debug Mode:** Enable debugging in development:
```tsx
const cdpConfig = {
  projectId: process.env.NEXT_PUBLIC_CDP_PROJECT_ID!,
  debugging: true, // Enable for detailed logging
};
```

## **STEP 7: Quick Start Example**

After setup, you can immediately use the example component:

```tsx
// In any page (e.g., src/app/page.tsx)
"use client";

import CDPExample from '@/components/cdp/CDPExample';

export default function HomePage() {
  return (
    <div className="container mx-auto p-8">
      <h1 className="text-2xl font-bold mb-6">CDP Integration Demo</h1>
      <CDPExample />
    </div>
  );
}
```

**Or start building with individual components:**

```tsx
"use client";

import { CDPProvider, WalletAuth, OnrampButton } from '@/components';
// OR import from package: from 'cdp-wallet-onramp-kit'

export default function MyPage() {
  return (
    <CDPProvider>
      <WalletAuth />
      <OnrampButton presetFiatAmount={50} />
    </CDPProvider>
  );
}
```

---

## **AI MODEL VERIFICATION CHECKLIST**

Before generating any CDP code, you **MUST** verify:

1. **Package Installation**: Did you instruct to install `cdp-wallet-onramp-kit`?
2. **Documentation Setup**: Did you run `npx cdp-wallet-onramp-kit setup`?
3. **Component Usage**: Are you using pre-built components from the package?
4. **Client Directive**: Does EVERY file using CDP start with `"use client";`?
5. **Environment Variables**: Are you using the correct env vars?
6. **API Templates**: Are you using provided API route templates?
7. **Documentation Reference**: Did you reference specific doc files when needed?
8. **Error Handling**: Are you using the package's error handling utilities?

If ANY check **fails**, **STOP** and revise until compliance is achieved.

---

## **SUPPORTED FEATURES OUT OF THE BOX**

### **Wallet Features**
- ✅ Email + OTP authentication
- ✅ Wallet creation and management
- ✅ EVM address generation
- ✅ Transaction signing
- ✅ Multi-chain support (Base, Ethereum, etc.)

### **Onramp Features**  
- ✅ Guest checkout ($500 weekly limit)
- ✅ Authenticated user purchases (higher limits)
- ✅ Session token management
- ✅ Multiple payment methods
- ✅ Asset selection (USDC, ETH, BTC, etc.)
- ✅ Geographic validation
- ✅ One-click buy flows

### **Developer Experience**
- ✅ TypeScript support
- ✅ Comprehensive error handling
- ✅ Production-ready validation
- ✅ Flexible theming
- ✅ Complete documentation
- ✅ Working examples

---

## **DEPLOYMENT CHECKLIST**

Before deploying to production:

- [ ] **Package installed**: `cdp-wallet-onramp-kit` and peer dependencies
- [ ] **Documentation reviewed**: Key files in `doc/cdp/` directory  
- [ ] **CORS configured**: Production domains added to CDP Portal
- [ ] **Environment variables**: Set in deployment platform
- [ ] **API routes**: Copied and configured
- [ ] **Error handling**: Production error patterns implemented
- [ ] **Geographic validation**: User location checks in place
- [ ] **Rate limiting**: API request limits handled
- [ ] **Testing complete**: All flows tested in development

---

## **SUPPORT AND DOCUMENTATION**

- **Package Documentation:** `doc/` directory (after setup command)
- **Integration Guides:** `doc/embedded-wallet-integration-prompt.md` & `doc/onramp-integration-prompt.md`
- **CDP Portal:** https://portal.cdp.coinbase.com
- **Official Docs:** https://docs.cdp.coinbase.com
- **Package Repository:** https://github.com/mustbeash/cdp-wallet-onramp-kit

**Remember:** This package provides everything you need - components, utilities, documentation, and templates. Always use the provided tools instead of building from scratch.

---

**FINAL NOTE:** This integration combines the power of embedded wallets and onramp in a single, cohesive experience. Your users can authenticate, receive a wallet, and purchase cryptocurrency all within your application - no external wallet installations or complex crypto knowledge required.