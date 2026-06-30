/**
 * FUTURE ADMIN PLATFORM DECOUPLING ARCHITECTURE CONFIGURATION
 * 
 * This configuration layer serves as an independent specification for building,
 * deploying, and maintaining a completely separate Admin Platform on a separate
 * codebase/domain without altering the core User Platform's bundle.
 */

export interface AdminSystemSpec {
  databaseCollections: {
    customProblems: string;
    securityLogs: string;
    userAnalytics: string;
    globalSettings: string;
  };
  apiEndpoints: {
    verifyPin: string;
    validateSession: string;
    systemLogs: string;
    logout: string;
  };
  securitySettings: {
    sessionTimeoutMs: number;
    maxFailedAttempts: number;
    temporaryLockoutMs: number;
  };
}

export const ADMIN_DECOUPLED_SPEC: AdminSystemSpec = {
  databaseCollections: {
    customProblems: "problems",
    securityLogs: "admin_security_logs",
    userAnalytics: "user_tracking", // Firestore tracking collection
    globalSettings: "system_config"
  },
  apiEndpoints: {
    verifyPin: "/api/admin/verify-pin",
    validateSession: "/api/admin/validate-session",
    systemLogs: "/api/admin/security-logs",
    logout: "/api/admin/logout"
  },
  securitySettings: {
    sessionTimeoutMs: 15 * 60 * 1000, // 15 Minute inactivity auto-clearance
    maxFailedAttempts: 5,             // Temporary lockout trigger
    temporaryLockoutMs: 5 * 60 * 1000 // 5 Minute cooling-off lockout span
  }
};

/**
 * ARCHITECTURAL GUIDANCE FOR SEPARATE DEPLOYMENT
 * 
 * To deploy the future Admin Platform as a separate static site or custom server:
 * 
 * 1. SEPARATE DOMAIN & HOLES:
 *    - Configure Google Cloud Run / Vercel to route target host e.g., admin.interviewpro.com to the admin container.
 *    - Direct target APIs to point to an isolated custom backend running on a separate endpoint.
 * 
 * 2. AUTONOMOUS AUTHENTICATION RULES (Firebase Storage & Rules):
 *    - Write custom security rules in `firestore.rules` protecting the collections under `admin_security_logs`:
 *      ```
 *      match /problems/{problemId} {
 *         allow read: if true;
 *         allow write: if request.auth != null && request.auth.token.admin == true;
 *      }
 *      match /admin_security_logs/{logId} {
 *         allow read, write: if request.auth != null && request.auth.token.admin == true;
 *      }
 *      ```
 *    - Standard users won't have write access to problems, or access to secure security logs.
 */
