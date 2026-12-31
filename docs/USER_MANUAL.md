# Obscura User Manual

Version 1.0.0

Obscura provides AI data protection for security incident reports and logs: it masks sensitive data before you share a report with an AI assistant or a vendor. This manual covers daily use, settings and troubleshooting.

## Contents

1. [Before you start](#1-before-you-start)
2. [Add a report](#2-add-a-report)
3. [Review the findings](#3-review-the-findings)
4. [Mask something Obscura missed](#4-mask-something-obscura-missed)
5. [Share the masked report](#5-share-the-masked-report)
6. [Restore the original values](#6-restore-the-original-values)
7. [Settings](#7-settings)
8. [Alias reference](#8-alias-reference)
9. [Security practices](#9-security-practices)
10. [Troubleshooting](#10-troubleshooting)

## 1. Before you start

Open `index.html` in a current version of Chrome, Edge, Firefox or Safari. No installation, account or internet connection is needed.

The page opens with a sample report that uses invented names. You can practise on it safely.

![Main window](images/main-light.png)

- **Left panel:** the report. Switch between **Masked**, **Original** and **Edit**.
- **Right panel:** the findings, grouped as **To review**, **Masked** and **Visible**.
- **Top right:** switch between **Mask** and **Restore**, and change the theme.

> **Important:** Detection is rule-based and can miss values. Always read the masked report before you share it.

## 2. Add a report

![Add a report](images/step-1-open.png)

**To paste text:** choose **New report** (1), then paste into the text area (3). Masking starts as soon as you paste.

**To open a file:** choose **Open file** (2), or drag the file onto the page.

| Supported | Not supported |
| --- | --- |
| `.docx`, `.txt`, `.log`, `.csv`, `.tsv`, `.json`, `.xml`, `.eml`, `.md`, `.html` | PDF, Excel, PowerPoint, `.doc`, `.msg`, images, `.zip` |

For an unsupported file, copy its text and paste it. The limits are 40 MB per file and 3 million characters per report.

To change pasted text, choose **Edit**. The text of an open Word file is read-only.

## 3. Review the findings

![Review the findings](images/step-2-review.png)

Obscura masks values it is confident about. Words it is unsure about stay visible and wait under **To review** (1).

1. Read the word, the reason it was flagged and the sentence it came from.
2. Correct its type in the list if needed.
3. Choose **Mask** (2) to hide it, or **Keep** (3) to leave it readable.

**Mask all shown** and **Keep all shown** apply one decision to every listed word.

You can also:

- **Reverse a decision:** open **Masked** or **Visible** and choose **Keep visible** or **Mask**.
- **Rename an alias:** under **Masked**, type over it. Use 2 to 40 letters, numbers, hyphens or underscores.
- **Locate a value:** choose its name to jump to it. Choose it again for the next occurrence.
- **Filter:** choose a coloured type, or use **Search**.
- **Undo:** choose **Undo** to reverse your latest masking decision.

## 4. Mask something Obscura missed

![Mask a selection](images/step-3-select.png)

1. Select the text in the report. It must be on one line and no longer than 120 characters.
2. In the blue bar (1), choose **Device**, **User**, **Person**, **Organisation** or **Other**.

Every occurrence of that text in the report is masked.

## 5. Share the masked report

![Share the masked report](images/step-4-share.png)

| Button | Result |
| --- | --- |
| **Copy** (1) | Copies the masked text. |
| **Download** (2) | Saves the masked report in the format you opened. Pasted text is saved as `.txt`. |
| **Copy for AI** (3) | Copies the masked text with an instruction to keep every alias unchanged. |

The status line (4) reports the result, and shows a warning in red if something needs attention.

If words are still undecided, a warning appears first:

![Warning about visible words](images/step-4-warning.png)

- **Mask them and continue** (1) hides the listed words. This is the safest choice.
- **Continue anyway** leaves them visible.
- **Cancel** returns to the report.

**Word files** keep their layout. Headers, footers, comments, links and file properties are cleaned too. Images and embedded files are not scanned, so check them yourself.

## 6. Restore the original values

![Restore the original values](images/step-5-restore.png)

1. Choose **Restore** at the top of the page.
2. Paste the reply that contains the aliases (2).
3. Read the result (3), then choose **Copy restored text**.

The restored text is sensitive again. Handle it like the original report.

### Keep the aliases for later

Aliases are lost when you close or reload the page. To keep them:

1. Choose **Save mapping** (1) before you close the page. This saves `obscura-mapping.json`.
2. Next time, choose **Restore > Open mapping** and select that file.

An opened mapping replaces the current aliases, and new reports reuse it. Passwords and keys are never saved in a mapping, so they cannot be restored from one.

**Clear everything** removes the report, your decisions and all aliases from the page.

## 7. Settings

### Main options

| Option | Setting | Effect |
| --- | --- | --- |
| **Public indicators** | **Mask** (default) | Public IPs, domains and URLs are masked. |
| | **Keep visible** | Public IPs, domains and URLs stay readable, which suits sharing indicators of compromise. |
| **Unfamiliar words** | **Ask me** (default) | Uncertain words wait for your decision. |
| | **Mask all** | Uncertain words are masked automatically. |

With **Keep visible**, first add your organisation's own domains and public IP ranges to **Always mask**.

### Lists and types

![Lists and types](images/lists-and-types.png)

| Setting | Use it for |
| --- | --- |
| **Your devices** | Device names to always catch, one per line. **Import CSV** adds them from an inventory file. |
| **Always mask** | Company names, your domains, project names and public ranges such as `41.33.2.0/24`. |
| **Never mask** | Words that must stay readable. |
| **Types to mask** | Clear a type to leave it visible. |
| **Remember these lists in this browser** | Keeps the settings for your next visit. Leave it clear on a shared computer. |

Choose **Save and rescan** to apply the changes.

## 8. Alias reference

The same value receives the same alias throughout the report, and in later reports during the session.

| Alias | Meaning | Alias | Meaning |
| --- | --- | --- | --- |
| `HOST-01` | Device | `PHONE-01` | Phone number |
| `USER-01` | User account | `ACCOUNT-01` | Card or bank account |
| `PERSON-01` | Person | `PERSONAL-ID-01` | Personal ID |
| `IP-INT-01` | Internal IP address | `SECRET-01` | Password or key |
| `IP-EXT-01` | Public IP address | `ORG-01` | Organisation |
| `DOMAIN-01` | Domain | `NETWORK-01` | Network name |
| `EMAIL-01` | Email address | `ID-01` | Ticket, ID or serial |
| `PATH-01` | URL path | `NAME-01` | Other name |
| `MAC-01` | MAC address | | |

File hashes, CVE IDs, MITRE ATT&CK IDs and file names normally stay readable.

## 9. Security practices

- Read the whole masked report before you share it, including images in Word files.
- Never send the mapping file with the masked report. Together they reveal the original values.
- Store the mapping with the same protection as the original report.
- Add your company name, domains and project names to **Always mask** before first use.
- Choose **Clear everything** when you finish on a shared computer.
- Follow your organisation's policy on sharing incident data, even when it is masked.

## 10. Troubleshooting

| Problem | Solution |
| --- | --- |
| "Obscura opens Word (.docx) and text files" | The format is not supported. Copy the text and paste it. |
| "That file is too large" | Split the report and process each part. |
| "Still visible inside longer text" | Select each listed value in the report and mask it. |
| "The browser blocked copying" | Use **Download**. |
| "That is not an Obscura mapping file" | Select the `.json` file created by **Save mapping**. |
| The report preview stops early | The preview shows the first 250,000 characters. **Copy** and **Download** include the whole report. |
| An alias was not restored | Check that the reply kept it unchanged, and open the mapping that belongs to that report. |
| An ordinary word is masked | Choose **Keep visible**, or add it to **Never mask**. |
| A device name is missed | Add it to **Your devices**. |
