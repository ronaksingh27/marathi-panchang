// Site switches. Everything that earns money or talks to a server is off until you fill it in.
export const CONFIG = {
  name: { mr: 'पंचांग', en: 'Marathi Panchang' },
  ads: false,                    // AdSense slots (max 3 per page, never above the main panchang)
  adsenseClient: '',             // e.g. 'ca-pub-0000000000000000'
  upi: '',                       // e.g. 'upi://pay?pa=name@bank&pn=Marathi%20Panchang' → shows "Support this site"
  cfAnalyticsToken: '',          // Cloudflare Web Analytics token (no cookies)
  pushWorker: '',                // e.g. 'https://panchang-push.<you>.workers.dev' (see workers/push)
  vapidPublicKey: '',
  eventsWorker: '',              // anonymous event counter (see workers/push, /e endpoint)
  appUrl: 'https://github.com/ronaksingh27/JyotishCalc',  // switch to the Play Store link after launch
  contactEmail: 'hello@example.com',
};
