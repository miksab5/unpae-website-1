import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'g7dqxq71',
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
  deployment: {
    appId: process.env.SANITY_STUDIO_APP_ID || 'og34xmuzb0ztd9tz9zg5ndqn',
    autoUpdates: true,
  },
})
