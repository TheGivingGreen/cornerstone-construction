/** Build time switches. next.config.ts fills these in; see .env.example. */
export const flags = {
  sarah: process.env.FEATURE_SARAH === 'true',
  damageAnalyzer: process.env.FEATURE_DAMAGE_ANALYZER === 'true',
  callrail: process.env.CALLRAIL_ENABLED === 'true',
  production: process.env.DEPLOY_CONTEXT === 'production',
  /** The GitHub Pages preview has no server, so nothing can be sent. */
  staticPreview: process.env.DEPLOY_CONTEXT === 'github-pages',
  showDrafts: process.env.NODE_ENV === 'development' || process.env.SHOW_DRAFTS === 'true',
};
