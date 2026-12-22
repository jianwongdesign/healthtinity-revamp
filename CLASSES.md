# Editing service dropdowns

1. In WordPress, open the teal **Classes & services** shortcut under **Studio content** and choose the category tab.
2. Click a dropdown name to edit its bilingual description, suitability, duration and important notices. Enter one notice per line. Choose **Intensity** and **Sweat** independently. The same numbers appear in both languages. Choose **No rating supplied** to hide a score. The English name is required. Chinese fields use the English text when blank. Rows marked **Uses contact message** still need an English description.
3. Use **Add entry**, **Move up**, **Move down** or **Remove entry** to change the list.
4. Click **Save service** to publish. Use **View English page** or **View Chinese page** to check the public result. Use **Dropdown section heading and introduction** to change the text introducing the directory. These fields accept English and Chinese. Leave both languages blank to restore the default wording. **Page introduction and photo** controls the hero.

The three group directories show one class profile at a time. At widths of 820 pixels and above, visitors can compare five classes per page by Intensity and Sweat. Select a name to read the full write-up beside the list. Smaller screens use a native class picker and Previous/Next controls. The first class with a supplied score opens by default, while the class order follows WordPress. The important notice expands within the selected profile and its enquiry link includes the class name.

The production directory reads local WordPress data before returning the page. Without JavaScript, visitors can still expand any class to read the full description and notice. Private coaching presents expandable goals at every width.

The fixed category names and URLs stay consistent with navigation:

| Category | Path |
| --- | --- |
| Yoga | `classes/yoga/` |
| Mat Pilates & Conditioning | `classes/mat-pilates/` |
| Therapy & Stretch | `classes/therapy-stretch/` |
| Private 1:1 | `classes/private-1-to-1/` |

Chinese versions use the same paths under `zh/`. The Classes menu, homepage class cards and footer offer Group Classes and Private 1:1. Group Classes opens `timetable/`, with the live schedule and teacher names first. The three group category descriptions remain linked below the schedule and their WordPress fields remain editable. Private 1:1 opens the individual coaching page and its enquiry action.

## Implementation and operation

- Plugin: `wordpress/healthtinity-classes/`; admin page `admin.php?page=ht-classes`.
- The editor requires `edit_pages`, checks a category-specific nonce and sanitizes
  all saved fields. Image IDs must identify actual image attachments. Up to 40
  types per category. Re-activation never overwrites saved content.
- Four active options: `htc_yoga`, `htc_mat-pilates`, `htc_therapy-stretch`,
  `htc_private-1-to-1`. Back up the database to retain edits.
- Read-only feed: `/index.php?rest_route=/healthtinity/v1/classes/yoga&lang=en`.
  Unknown categories return 404; public writes are not registered. Feed responses
  are no-store. WordPress provides CORS for the GitHub preview.
- Production class pages render their directory and introduction from the same WordPress data before the browser refreshes from this feed. Static preview pages hydrate from this feed. `CLASSES_API` overrides the endpoint
  prefix at build time. Default copy in `defaults.json` provides a no-JS/network
  fallback. Search titles and meta descriptions come from the static build. The live site reads the same-origin WordPress feed.
- Run `wp eval-file tests/classes-integration.php` (use a private server copy):
  The checks cover sanitization, nonce/capability enforcement, translations,
  save/read round trips, empty types and the read-only API. Fixture edits are
  restored in `finally`.

Backup before installation:
`/home/u146877548/healthtinity-backups/before-classes-20261120-172223/`
contains the previous staging files and WordPress SQL.
