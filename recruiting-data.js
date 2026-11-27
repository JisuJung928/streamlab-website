// Shared source of truth for the "Recruiting" section shown on both
// index.html (homepage card) and members.html (#join section).
//
// To open or close recruitment, just flip `open` below — both pages
// switch to the matching wording automatically. Edit the text inside
// `whenOpen` / `whenClosed` to change what each state says.

export const RECRUITING = {
  open: false,

  whenOpen: {
    label: 'Recruiting',
    heading: 'We are looking for researchers to join us',
    message: 'We are currently recruiting highly motivated graduate students and researchers. If you are interested, please get in touch.',
  },

  whenClosed: {
    label: 'Join us',
    heading: 'Interested in joining STREAM Lab?',
    message: 'We have no open positions at the moment, but we are always happy to hear from motivated students and researchers. Feel free to reach out about future opportunities.',
  },
};

export function currentRecruiting() {
  return RECRUITING.open ? RECRUITING.whenOpen : RECRUITING.whenClosed;
}
