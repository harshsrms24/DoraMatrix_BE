// enums.ts
export const JiraWebhookEvents = {
  ISSUE_CREATED: 'jira:issue_created',
  ISSUE_UPDATED: 'jira:issue_updated',
  ISSUE_DELETED: 'jira:issue_deleted',
  ISSUE_ASSIGNED: 'jira:issue_assigned',
  COMMENT_CREATED: 'comment_created',
  SPRINT_CHANGED: 'sprint_changed',
} as const;

export type JiraWebhookEvent = typeof JiraWebhookEvents[keyof typeof JiraWebhookEvents];
