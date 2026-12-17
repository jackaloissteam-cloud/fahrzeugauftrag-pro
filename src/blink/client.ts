import { createClient } from '@blinkdotnew/sdk'

export const blink = createClient({
  projectId: import.meta.env.VITE_BLINK_PROJECT_ID || 'fahrzeugau-yspamvsk',
  publishableKey: import.meta.env.VITE_BLINK_PUBLISHABLE_KEY || 'blnk_pk_Psgz4hN8yxaDWoZMRuWGTUmb4CAUUGz0',
  authRequired: false,
  auth: { mode: 'managed' },
})
