const en = {
  independent: 'App Jumpa Chat is an independent guide that helps you verify that destination before you leave this page.',
  destination: 'Official browser address',
  disclosure: 'Independent guide. Not affiliated with, sponsored or endorsed by Jumpa.',
  conditions: [['Google sign-in','Sign in on Jumpa, never here. Set your date of birth and gender there.'],['18 or older','The destination service states an adult-only requirement.'],['No download','Open the web app in a browser on Android, iPhone or a computer.']],
  skipToContent: 'Skip to content', menu: 'Menu', pageContents: 'On this page',
  backToGuide: 'Back to the Jumpa guide', checkedOn: 'Last checked', lastChecked: 'Last checked',
  comparisonTable: 'Information comparison',
  openJumpa: 'Open official Jumpa', faqTitle: 'Frequently asked questions', madeWith: 'Made with ShipSite.ai',
  contact: {
    email: 'Email for a reply', message: 'Message', submit: 'Send message',
    sending: 'Sending message…',
    success: 'Message stored. The owner can review it and reply to the email you provided.',
    error: 'The message was not stored. Check the fields and try again.'
  }
};
export type UIStrings = typeof en;
export function uiStringsFor(_language?: string): UIStrings { return en; }
