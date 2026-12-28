import links from '../data/site-links.json' with { type: 'json' };

// Keep URL parsing and percent encoding in the app. Authors edit the destinations.
export const feedback = links.feedback;
export const shareUrl = (text: string) => links.share + encodeURIComponent(text);
