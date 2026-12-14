// What each page editor shows. type: text | area | image | color | font | list (of objects) | strings
const T = (k, label, hint, max) => ({ k, label, type: 'text', hint, max });
const A = (k, label, hint, max) => ({ k, label, type: 'area', hint, max });
const C = (k, label) => ({ k, label, type: 'check' });
const I = (k, label, hint) => ({ k, label, type: 'image', hint });
export const FONTS = ['Poppins', 'Inter', 'Roboto', 'Open Sans', 'Montserrat', 'Lato', 'Nunito', 'Hind Siliguri', 'Noto Sans Bengali', 'Playfair Display'];

export const PAGES = {
  home: { label: 'Home', icon: '🏠', url: '/', path: 'home', sections: [
    { title: 'Hero (top of page)', fields: [T('eyebrow', 'Small line above title'), T('title1', 'Title – line 1'), T('title2', 'Title – line 2 (coloured)'), T('subtitle', 'Subtitle'),
      { k: 'bullets', label: 'Tick points', type: 'strings' }, T('btn1', 'Main button text'), T('btn2', 'Second button text')] },
    { title: 'Hero image slider', fields: [{ k: 'heroSlides', label: 'Slider images', type: 'list', name: 'alt', of: [I('image', 'Slide image', 'Use same-size images (about 1600 x 1000 px) for the best look.'), T('alt', 'Image alt text (SEO)', 'Describe the picture in a few words, e.g. "Students at a Malaysian university".', 200)], hint: 'Add 2 or more images to get a slider with dots. Slides change automatically.' },
      T('heroInterval', 'Seconds per slide', 'Between 2 and 30. Default is 4.'), C('heroAuto', 'Slide automatically'),
      I('heroImage', 'Single hero image (used only if no slider images are added)'), T('heroImageAlt', 'Single hero image alt text (SEO)')] },
    { title: 'Scrolling announcement bar', fields: [{ k: 'ticker', label: 'Messages', type: 'strings', hint: 'These slide across the blue bar.' }] },
    { title: 'Highlights (icon row)', fields: [{ k: 'features', label: 'Highlights', type: 'list', name: 'title', of: [T('icon', 'Emoji / icon'), T('title', 'Text')] }] },
    { title: 'Universities', fields: [T('uniTitle', 'Section title'), T('uniSub', 'Section subtitle'), { k: 'universities', label: 'Universities', type: 'list', name: 'name', of: [T('name', 'Name'), I('logo', 'Logo')] }] },
    { title: 'Why choose us', fields: [T('whyTitle', 'Title'), { k: 'why', label: 'Reasons', type: 'strings' }, T('whyBtn', 'Button text'), I('whyImage', 'Image (optional)'), T('whyImageAlt', 'Image alt text (SEO)')] },
    { title: 'Visa process steps', fields: [T('stepsTitle', 'Title'), T('stepsSub', 'Subtitle'), { k: 'steps', label: 'Steps', type: 'list', name: 'title', of: [T('icon', 'Emoji / icon'), T('title', 'Step name')] }] },
    { title: 'Numbers band (animated counters)', fields: [{ k: 'stats', label: 'Numbers', type: 'list', name: 'label', of: [T('value', 'Number (e.g. 5000)'), T('suffix', 'After number (e.g. + or %)'), T('label', 'Label')] }] },
    { title: 'Reviews slider', fields: [T('storiesTitle', 'Title'), T('storiesSub', 'Subtitle'), T('writeReview', 'Google "write a review" button text'), { k: 'stories', label: 'Your own reviews / success stories (shown with Google reviews)', type: 'list', name: 'name', of: [T('name', 'Student name'), T('uni', 'University'), A('text', 'Story'), I('image', 'Photo')] }] },
    { title: 'Call-to-action banner', fields: [T('ctaTitle', 'Title'), A('ctaText', 'Text'), T('ctaBtn', 'Button text')] },
  ], extra: [{ title: 'Visa finder (home page box)', path: 'finder', fields: [T('title', 'Box title'), A('sub', 'Box subtitle'), { k: 'citizens', label: 'Citizenship list', type: 'strings' },
      { k: 'countries', label: 'Countries', type: 'list', name: 'name', of: [T('name', 'Country'), T('flag', 'Flag emoji'), { k: 'visas', label: 'Visa types', type: 'list', name: 'type', of: [T('type', 'Visa type'), T('fee', 'Fee'), T('time', 'Processing time'), { k: 'documents', label: 'Documents needed', type: 'strings' }, A('note', 'Extra note')] }] }] }] },
  blog: { label: 'Blog page', icon: '📰', url: '/blog', path: 'blog', sections: [{ title: 'Blog page heading', fields: [T('title', 'Page title'), A('sub', 'Subtitle')] }], note: 'To write or edit articles go to Posts.' },
  visa: { label: 'Visa page', icon: '🛂', url: '/student-visa', path: 'visa', sections: [
    { title: 'Page heading', fields: [T('title', 'Page title'), A('intro', 'Introduction'), I('heroImage', 'Banner image'), T('heroAlt', 'Banner image alt text (SEO)')] },
    { title: 'Content sections', fields: [{ k: 'sections', label: 'Sections', type: 'list', name: 'heading', of: [T('heading', 'Heading'), A('text', 'Text')] }] },
    { title: 'Requirements checklist', fields: [{ k: 'requirements', label: 'Requirements', type: 'strings' }] },
    { title: 'FAQ', fields: [{ k: 'faqs', label: 'FAQs', type: 'list', name: 'q', of: [T('q', 'Question'), A('a', 'Answer')] }] }] },
  contact: { label: 'Contact page', icon: '✉️', url: '/contact', path: 'contact', sections: [
    { title: 'Page text', fields: [T('title', 'Page title'), A('intro', 'Introduction'), T('successMsg', 'Message shown after sending')] },
    { title: 'Map location', fields: [{ k: 'showMap', label: 'Show map on the Contact page', type: 'check' }, T('mapTitle', 'Map heading'), A('mapAddress', 'Location / address for the map', 'Type the full address or place name, e.g. "Dhanmondi 27, Dhaka". The map updates automatically. Empty = uses the address from Settings.'), A('mapEmbed', 'Or paste a Google Maps embed code (optional)', 'In Google Maps: Share → Embed a map → Copy HTML, then paste it here. This overrides the address above.')] }], note: 'Phone, email and address are in Settings.' },
  footer: { label: 'Footer', hidden: true, url: '/', path: 'footer', note: 'Social media icons only appear when a link is filled in. The copyright line can use {year} for the current year.', sections: [
    { title: 'Footer columns', fields: [{ k: 'columns', label: 'Columns (each has a heading and links)', type: 'list', name: 'title', of: [T('title', 'Column heading'),
      { k: 'links', label: 'Links', type: 'list', name: 'label', of: [T('label', 'Link text'), T('url', 'Link address', 'Use /contact for pages of this site or https://... for other sites. # = no link yet.'), C('external', 'Show ↗ arrow and open in a new tab')] }] }] },
    { title: 'Region / language box', fields: [C('showRegion', 'Show the region / language box'), T('region', 'Text', 'Example: Bangladesh | English')] },
    { title: 'Colour', fields: [{ k: 'bg', label: 'Footer background colour', type: 'color' }] },
  ], extra: [{ title: 'Social media links', path: 'site', fields: [T('facebook', 'Facebook URL'), T('instagram', 'Instagram URL'), T('x', 'X (Twitter) URL'), T('linkedin', 'LinkedIn URL'), T('youtube', 'YouTube URL'), T('tiktok', 'TikTok URL')] },
    { title: 'Copyright line', path: 'site', fields: [T('footerText', 'Copyright text', 'Use {year} to show the current year automatically.')] }] },
  seo: { label: 'SEO', hidden: true, url: '/sitemap.xml', viewLabel: 'View sitemap ↗', path: 'seo', note: 'Your sitemap is at /sitemap.xml and robots file at /robots.txt. Submit the sitemap in Google Search Console. Blog posts have their own SEO box inside each post.', sections: [
    { title: 'Site-wide SEO', fields: [T('siteUrl', 'Website address', 'Your live address, e.g. https://yourdomain.com (used for the sitemap, canonical links and social previews).'), A('description', 'Default meta description', 'Used on any page that has no description of its own.', 320),
      I('ogImage', 'Social share image', 'Shown when your site is shared on Facebook, WhatsApp, LinkedIn. Best size 1200 x 630 px.'), I('favicon', 'Favicon (browser tab icon)', 'Square PNG, at least 64 x 64 px.'),
      C('indexing', 'Allow search engines to index this website (untick only while testing)')] },
    { title: 'Home page', fields: [T('homeTitle', 'Meta title', 'Best 50-60 characters. Leave empty to use the site title.', 70), A('homeDesc', 'Meta description', 'Best 140-160 characters.', 320)] },
    { title: 'Blog page', fields: [T('blogTitle', 'Meta title', 'Best 50-60 characters.', 70), A('blogDesc', 'Meta description', 'Best 140-160 characters.', 320)] },
    { title: 'Student Visa page', fields: [T('visaTitle', 'Meta title', 'Best 50-60 characters.', 70), A('visaDesc', 'Meta description', 'Best 140-160 characters.', 320)] },
    { title: 'Contact page', fields: [T('contactTitle', 'Meta title', 'Best 50-60 characters.', 70), A('contactDesc', 'Meta description', 'Best 140-160 characters.', 320)] },
    { title: 'Google tools', fields: [T('gsc', 'Google Search Console verification', 'In Search Console choose "HTML tag" and paste the whole tag or just the code from content="...".'),
      T('ga4', 'Google Analytics 4 Measurement ID', 'Looks like G-XXXXXXXXXX. If GA4 is already set up inside Tag Manager, leave this empty so visits are not counted twice.'), T('gtm', 'Google Tag Manager container ID', 'Looks like GTM-XXXXXXX.'),
      T('bing', 'Bing Webmaster verification (optional)', 'Paste the code or the whole meta tag.')] },
  ] },
};
