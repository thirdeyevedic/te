# Imagery — Third Eye Events

**The imagery on this site is illustrative: AI-generated examples plus
client-supplied photographs.** Nothing here is a record of a real event, venue,
couple or person. See `CREDITS.md` for the exact provenance of every asset —
which are generated examples and which are client-supplied photographs.

## How the assets are organised

```
public/images/
  hero-cinematic.jpg          homepage hero (1920×1080)
  og.jpg                      social share card (1200×630)
  founder-portrait.svg        hand-drawn "third eye" portrait plate (not AI)
  destinations/<slug>/
    hero.jpg                  wide crop, used by the destination page hero
    card.jpg                  portrait crop, used by listing cards
  signature/<entry>-hero.jpg  wide crop for the signature entry page hero
  signature/<entry>-card.jpg  portrait crop for the homepage card
  weddings/                   section heroes (vedic, destination, concepts…)
  vedic/                      Vedic hero + satvik dining
  about/                      about, story, philosophy, vision, founder
  ip/                         one hero per owned IP Events
  production/                 one hero per production service
  contact-hero.jpg
  CREDITS.md                  provenance for every asset
```

Each of the 30 venue pages has its own generated hero under
`destinations/<country>/<venue>.jpg` (a `venue-<country>-<slug>` slot), composed
from that venue's concept and inheriting its country's colour/lens/frame so the
set reads as one commissioned shoot. Venue related-cards reuse the sibling
venue's hero.

## Why generated examples, not sourced stock

The previous set came from Wikimedia Commons — licence-clean and free, but
Commons is a keyword index rather than a visual search. The picks were routinely
off-brand: a Giovanni Boldini oil painting as the founder hero, a 1925 Charlie
Chaplin still for Feature Films, an anti-Putin rally in Moscow for Political &
Public, a Canon lens product shot for Branded Content. See
`scripts/IMAGE_RULESET.md` for the full post-mortem.

Generation replaces that with art direction we control. These are illustrative
examples for design review and owner sign-off, to be replaced by real event
photography as it becomes available — drop a commissioned photo over any path
at the same aspect ratio and the layout holds (see "Replacing an image" below).

## How the set is made

Two scripts, run in order:

```bash
python scripts/cf_generate.py     # all slots (incl. 30 venue heroes) -> /tmp/imgwork/gen/
python scripts/apply_generated.py # crop, resize, compress -> public/, credits
python scripts/make-responsive.py # @480/@768/@800/@1200 variants + srcset manifest
```

`cf_generate.py` calls Cloudflare Workers AI directly (`flux-2-klein-4b`) using
`CLOUDFLARE_API_TOKEN` from `.env` (falling back to the `wrangler login` OAuth
token). No per-image cost — Workers AI includes 10,000 Neurons/day free, which
is roughly 60–75 images.

Each prompt is written from the page copy it sits beside, not from a category
label — read the docstring in `cf_generate.py` for why that distinction is the
whole point. Every prompt shares one house style so all generations read as a
single commissioned shoot. Venue slots inherit their country's colour/lens/frame
via `art_slot()`, so the 30 venue heroes stay in the same visual family as their
destination heroes.

Generation is resumable, and `--only <slot> [<slot>…]` regenerates specific
frames:

```bash
python scripts/cf_generate.py --only dest-kyoto            # one hero
python scripts/cf_generate.py --only card-dest-kyoto       # one card
python scripts/cf_generate.py --force --only sig-shiva-entry
```

Contact sheets for visual review land in `/tmp/imgwork/gen-sheets/`.

## Replacing an image

Every page references these paths directly, so a commissioned photograph can be
dropped over any file without touching code — keep the filename and the aspect
ratio and the layout holds.

Wide heroes are 16:9; listing cards are 3:4. Cards are composed for portrait
rather than cropped from the hero, so replacing a destination means replacing
two files.

**If you commission real photography, change the corresponding row in
`CREDITS.md` to `client-supplied photograph`.** That file is the disclosure
record — generated examples must stay disclosed as generated until replaced.

## Disclosure

The images are illustrative of the kind of work Third Eye Events does. They must
not be presented as a record of past events. Prompts deliberately avoid
recognisable faces: where people appear they are silhouetted, seen from behind,
or out of focus. There is no AI-generated portrait of the founder — if a real
founder photograph is needed, it has to be supplied.

## Licensing

Generated output from Workers AI is not subject to the source licences that
governed the Commons set, so no attribution obligations attach. Provenance is
still recorded in `CREDITS.md`.
