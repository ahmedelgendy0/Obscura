![Obscura](docs/images/banner.jpg)

# Obscura

**AI data protection for security incident reports and logs, in a single HTML file.**

*Share the incident. Not the identities.*

![HTML | JavaScript](https://img.shields.io/badge/HTML-JavaScript-F7DF1E)
![Platform: Browser](https://img.shields.io/badge/Platform-Browser-2D56C9)
![Runs offline](https://img.shields.io/badge/Runs-Offline-orange)
![License: MIT](https://img.shields.io/badge/License-MIT-green)

Obscura finds the sensitive values in a report (devices, accounts, people, IPs, domains, keys and
more), replaces each one with a consistent alias such as `HOST-01`, and lets you share the result
with a vendor or an AI assistant. When the reply comes back, it puts the real names back.

Nothing to install, and reports never leave your browser.

![Obscura](docs/images/main-dark.png)

## Quick start

1. Download the repository: **Code > Download ZIP**, then extract it. Or clone it:

   ```sh
   git clone https://github.com/ahmedelgendy0/Obscura.git
   ```

2. Open `index.html` in your browser. A sample report with invented names is already loaded.
3. Choose **New report** and paste your own, or choose **Open file**.

For every option, see the **[User Manual](docs/USER_MANUAL.md)** ([PDF](docs/Obscura-User-Manual.pdf)).

## Walkthrough

### 1. Add a report

Choose **New report** (1) and paste into the text area (3), or choose **Open file** (2).

![Add a report](docs/images/step-1-open.png)

### 2. Review unfamiliar words

Words Obscura is unsure about wait under **To review** (1). Choose **Mask** (2) or **Keep** (3).

![Review unfamiliar words](docs/images/step-2-review.png)

### 3. Mask anything it missed

Select the text in the report, then choose what it is in the blue bar (1).

![Mask a selection](docs/images/step-3-select.png)

### 4. Share the masked report

Use **Copy** (1), **Download** (2) or **Copy for AI** (3), which adds instructions to keep the aliases.
The line at the bottom (4) confirms the result.

![Share the masked report](docs/images/step-4-share.png)

If a word is still undecided, Obscura warns you before anything is copied or saved.

![Warning about visible words](docs/images/step-4-warning.png)

### 5. Put the real names back

Open **Restore**, paste the reply (2) and read the restored text (3). Use **Save mapping** (1) if you
will need the aliases after closing the page.

![Restore the original values](docs/images/step-5-restore.png)

## Features

- **16 types**: devices, users, people, IPs, domains, emails, URL paths, MACs, phones, cards and IBANs,
  personal IDs, passwords and keys, organisations, networks, serials and other names
- **Device names found by context**, so a server called `narnia` can be caught
- **Consistent aliases**: the same value gets the same alias everywhere
- **Technical evidence stays readable**: hashes, CVE IDs, MITRE ATT&CK IDs and file names
- **Optional visible indicators**: keep public IPs, domains and URLs readable
- **Word files** keep their layout, and their headers, comments, links and properties are cleaned
- **Arabic support** for common names and labels
- **Your own lists** of devices, words to always mask and words to never mask
- **Dark and light themes**

## Screenshots

| Light theme | Lists and types |
| --- | --- |
| ![Light theme](docs/images/main-light.png) | ![Lists and types](docs/images/lists-and-types.png) |

## Sample output

- [`samples/sample-report.txt`](samples/sample-report.txt): the original report
- [`samples/sample-report-masked.txt`](samples/sample-report-masked.txt): the masked version

The names, addresses and keys in the samples and screenshots are **fictional**.

## How it works

```mermaid
flowchart LR
    A[Report or log] --> B[Detection rules]
    L[Your lists, optional] --> B
    B --> C[Review]
    C --> D[Masked report]
    C --> M[Alias mapping]
    D --> R[Reply from AI or vendor]
    R --> S[Restore]
    M --> S
```

## Requirements

- A current version of Chrome, Edge, Firefox or Safari
- Node.js 18 or later, only to run the tests: `node --test`

## Privacy

Reports are processed in the page, and its Content Security Policy blocks network requests. Lists are
stored in the browser only if you tick **Remember these lists**. A saved mapping holds the original
values, so protect it like the original report.

## Limitations

- Detection is rule-based, so misses and false positives happen. Read the masked report before sharing.
- Images and embedded files inside Word documents are not scanned.
- PDF and Excel files cannot be opened. Copy their text and paste it.

## Contributing

Issues and pull requests are welcome, especially missed values and false positives. Use invented data
in examples, never a real report.

## License

[MIT](LICENSE) (c) 2026 Ahmed Elgendy. Includes fflate, see [third-party notices](THIRD_PARTY_NOTICES.md).
MITRE ATT&CK is a registered trademark of The MITRE Corporation.
This project is not affiliated with MITRE.
