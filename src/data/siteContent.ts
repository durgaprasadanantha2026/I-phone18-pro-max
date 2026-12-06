export type ContentEntry = { title: string; body: string }

export const siteContent: Record<string, ContentEntry> = {
  phones: {
    title: 'Phones',
    body: `## Phones

The phones we test for two weeks, not two days. We shoot 1,000+ photos, run battery loops, and live with the thing in a pocket. Scores are out of 10; anything under 8.5 does not get a recommendation.

### Sample entries
- **iPhone 18 Pro** — *Excellent, 9.2.* Titanium done properly, three 48MP sensors, two-day battery on light use. The first iPhone in years that feels like a new object. From $1,199.
- **iPhone 17 Pro** — *Very good, 8.7.* Still the camera to beat at its price, but the body is heavier and the telephoto is only 12MP. From $1,099.
- **Pixel 9 Pro** — *Very good, 8.6.* The best point-and-shoot camera in this group; Tensor G5 runs warm under load. From $999.
- **Galaxy S25 Ultra** — *Good, 8.3.* Class-leading battery and a 200MP main sensor, but 218g and a 6.9-inch slab. From $1,299.`,
  },
  laptops: {
    title: 'Laptops',
    body: `## Laptops

Laptops are tested for a month: build quality, thermals under sustained load, battery in real work, and whether the keyboard is worth typing on for eight hours.

### Sample entries
- **13-inch ultraportable (reference)** — *Excellent, 9.0.* Fanless, all-day battery, keyboard that does not flex. The travel machine.
- **16-inch creator laptop** — *Very good, 8.6.* Discrete GPU that actually sustains, but 2.1kg and a loud fan curve.
- **Budget 14-inch** — *Good, 7.9.* Honest screen, plastic chassis, fine for documents and calls. Not for editing.`,
  },
  audio: {
    title: 'Audio',
    body: `## Audio

Headphones and earbuds tested on commutes, in offices, and on flights. We measure ANC depth, battery, and whether the case fits in a jeans pocket.

### Sample entries
- **Over-ear ANC flagship** — *Excellent, 9.1.* The quietest pair we have worn; 30-hour battery; case is too big for a pocket.
- **True-wireless earbuds** — *Very good, 8.5.* Strong ANC for the size, multipoint that actually works, six hours per charge.
- **Open-ear sport buds** — *Good, 8.0.* Hear everything around you; bass is thin; great for running.`,
  },
  wearables: {
    title: 'Wearables',
    body: `## Wearables

Watches and bands worn for three weeks. We check sleep tracking against a reference, GPS accuracy on runs, and whether the battery survives a long weekend.

### Sample entries
- **Smartwatch flagship** — *Excellent, 8.9.* Best health sensors here, two-day battery, app ecosystem that matters.
- **Fitness band** — *Very good, 8.4.* Two weeks of battery, accurate heart rate, no third-party apps.
- **Hybrid analog watch** — *Good, 7.8.* Six-month battery, basic notifications, lovely object.`,
  },
  cameras: {
    title: 'Cameras',
    body: `## Cameras

Cameras tested in the field, not the lab: handling, autofocus in bad light, and whether the JPEGs are good enough to skip editing.

### Sample entries
- **Full-frame mirrorless** — *Excellent, 9.2.* The autofocus is witchcraft; battery is the only weak point.
- **Compact APS-C** — *Very good, 8.7.* Pocketable, great lens, menu system from 2014.
- **Action camera** — *Good, 8.1.* Indestructible, excellent stabilization, tiny sensor in low light.`,
  },
  about: {
    title: 'About',
    body: `## About

Probe is a small hardware review publication. We test devices for a fortnight and tell you what survived. No sponsored content, no affiliate links in the verdict, no score inflation. Founded 2024, based in London. Staff of four, plus a rotating bench of specialist contributors.`,
  },
  method: {
    title: 'Method',
    body: `## Method

### How we test
1. **Two weeks minimum.** Every device is used as a primary device for at least 14 days before a score is written.
2. **Measured where it matters.** Battery in real use, not manufacturer loops. Brightness with a meter. Weight on a scale. Charging with a power meter.
3. **Photos are unedited.** Every sample in a review comes straight off the device. No grading, no presets, no sharpening.
4. **Scores are not curves.** A 9 means genuinely excellent, not "best of this year's crop." We re-score older reviews when the market moves.
5. **No surprises.** We tell you the price, the storage, and the compromises in the first paragraph.

### Scoring
- 9.0–10.0: Excellent — buy it.
- 8.0–8.9: Very good — recommended with caveats.
- 7.0–7.9: Good — fine for the right person.
- Below 7.0: Not recommended.`,
  },
  careers: {
    title: 'Careers',
    body: `## Careers

We hire slowly and rarely. Current openings:

- **Hardware reviewer (phones)** — full-time, London. Two years of published reviews required.
- **Contributing photographer** — freelance. Send a portfolio of 12 unedited frames.
- **Editorial intern** — six months, paid. Applications open each January.

To apply: careers@probe.media with the role in the subject line and two samples of your work.`,
  },
  contact: {
    title: 'Contact',
    body: `## Contact

- **Reviews & tips:** tips@probe.media
- **Press:** press@probe.media
- **General:** hello@probe.media
- **Address:** Probe Media, 14 Clerkenwell Green, London EC1R 0DP, United Kingdom
- **Response time:** 3–5 business days. We read everything; we reply to most.`,
  },
  privacy: {
    title: 'Privacy',
    body: `## Privacy

Probe collects the minimum data needed to run the site: anonymous analytics (page views, device type, referrer), and email addresses you voluntarily give us (newsletter, "notify me" alerts). We do not sell data, run cross-site tracking, or build profiles. Analytics are aggregated and anonymized within 30 days. You can request deletion of your email at any time by writing to privacy@probe.media. Hosted on Cloudflare; data may be processed in the EU and US under standard contractual clauses.`,
  },
  terms: {
    title: 'Terms',
    body: `## Terms

By using probe.media you agree to these terms. Content is provided "as is" for information; we are not liable for purchasing decisions. Scores and opinions are editorial. Reproducing more than 100 words or any image requires written permission. We may update these terms; continued use constitutes acceptance. Governing law: England and Wales.`,
  },
  cookies: {
    title: 'Cookies',
    body: `## Cookies

We use a small number of cookies: one for analytics (anonymous, first-party), one to remember your theme preference, and one for the newsletter signup flow. No advertising or tracking cookies. You can disable cookies in your browser; the site will still work, though the theme preference will not persist.`,
  },
  licenses: {
    title: 'Licenses',
    body: `## Licenses

- **Content:** © Probe Media. All rights reserved. Quoting with attribution is fine; bulk reproduction is not.
- **Code:** The site's source is MIT-licensed where noted in the repository.
- **Images:** Photographs are © Probe Media unless credited otherwise. Press use with credit is permitted; commercial use requires a license.
- **Third-party:** Icons from Lucide (ISC), fonts from Google (OFL), animation via Motion (MIT). Full attribution in the repository's LICENSE file.`,
  },
  reviews: {
    title: 'Reviews',
    body: `## Reviews

Browse reviews by category. Each link below jumps to that category.

- [Phones](#phones)
- [Laptops](#laptops)
- [Audio](#audio)
- [Wearables](#wearables)
- [Cameras](#cameras)`,
  },
  probe: {
    title: 'Probe',
    body: `## Probe

- [About](#about)
- [Method](#method)
- [Careers](#careers)
- [Contact](#contact)`,
  },
  legal: {
    title: 'Legal',
    body: `## Legal

- [Privacy](#privacy)
- [Terms](#terms)
- [Cookies](#cookies)
- [Licenses](#licenses)`,
  },
}