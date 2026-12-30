const en = {
  independent: 'App Jumpa Chat is an independent guide that helps you verify that destination before you leave this page.',
  destination: 'Official browser address',
  disclosure: 'Independent guide. Not affiliated with, sponsored or endorsed by Jumpa.',
  conditions: [['Google sign-in','Sign in on Jumpa, never here. Set your date of birth and gender there.'],['18 or older','The destination service states an adult-only requirement.'],['No download','Open the web app in a browser on Android, iPhone or a computer.']],
  skipToContent: 'Skip to content', menu: 'Menu', pageContents: 'On this page',
  backToGuide: 'Back to the Jumpa guide', backToAddress: 'Back to the official address', policyNavigation: 'Policy pages', checkedOn: 'Last checked', lastChecked: 'Last checked',
  openJumpa: 'Open official Jumpa', faqTitle: 'Frequently asked questions', madeWith: 'Made with ShipSite.ai',
  email: 'Reply email (optional)', message: 'Message', send: 'Send message',
  sending: 'Sending…', sent: 'Your message was saved for the guide team.',
  failed: 'Your message could not be saved. Please try again.',
  limited: 'Too many submissions. Please wait before trying again.',
  invalidEmail: 'Enter a valid email address or leave this field blank.',
  empty: 'Enter a message before sending.', large: 'Please shorten your message and try again.'
};
export type UIStrings = typeof en;
export function uiStringsFor(_language?: string): UIStrings { return en; }
