# Kuisbedrijf — WhatsApp Lead Follow-up Workflow

Automated n8n workflow that handles incoming WhatsApp messages for a Belgian trades business (plumber, electrician, renovation). Generates a Dutch AI reply via Claude, logs the lead in Notion, sends the reply to the customer, and automatically follows up after 3 days if nobody has updated the lead.

---

## Workflow overview

```
Twilio WhatsApp webhook
        │
        ├──► Respond to Twilio (immediate TwiML 200 OK)
        │
        └──► Call Claude API (claude-sonnet-4-20250514)
                    │
              Parse Claude Response
                    │
              Create Notion Lead
                    │
              Send WhatsApp Reply (Twilio)
                    │
              Wait 3 Days
                    │
              Get Notion Lead (refresh status)
                    │
              Check Status == "Nieuw"?
               │               │
             YES               NO
               │               └──► (workflow ends)
               │
        Send Follow-up WhatsApp
```

---

## Import into n8n

1. Open your n8n instance
2. Go to **Workflows → Import from file**
3. Select `workflow.json` from this repository
4. Proceed with credential setup below

---

## Credential setup

Create these three credentials in **n8n → Settings → Credentials** before activating the workflow.

### 1. Anthropic API Key

| Field | Value |
|---|---|
| Credential type | **HTTP Header Auth** |
| Name | `Anthropic API Key` |
| Header Name | `x-api-key` |
| Header Value | Your Anthropic API key (`sk-ant-...`) |

### 2. Notion API Key

| Field | Value |
|---|---|
| Credential type | **Notion API** |
| Name | `Notion API Key` |
| API Key | Your Notion Internal Integration Token (`secret_...`) |

Make sure the integration has access to your Leads database in Notion (open the database page → **... → Connect to → your integration**).

### 3. Twilio Account

| Field | Value |
|---|---|
| Credential type | **Twilio API** |
| Name | `Twilio Account` |
| Account SID | Your Twilio Account SID |
| Auth Token | Your Twilio Auth Token |

After creating all three credentials, open each node in n8n that shows a red credential warning and select the matching credential from the dropdown.

---

## Configuration checklist

### Twilio sender number

In the **Send WhatsApp Reply** and **Send Follow-up WhatsApp** nodes, replace the placeholder `from` number:

```
whatsapp:+14155238886
```

with your actual Twilio WhatsApp-enabled number in the same format (e.g. `whatsapp:+32XXXXXXXXX`).

### Twilio sandbox webhook URL

In the [Twilio Console](https://console.twilio.com/) under **Messaging → Try it out → Send a WhatsApp message**, set:

- **When a message comes in:** `https://YOUR-N8N-HOST/webhook/whatsapp-lead-followup`
- **Method:** `HTTP POST`

For a production Twilio-approved number, configure the same URL in your phone number's messaging webhook settings.

### Notion database columns

The Leads database (`b92a5cc6a7b14066b0626a94b1360b90`) must have these columns with exactly these names and types:

| Column name | Notion type | Notes |
|---|---|---|
| `Naam` | **Title** | Primary column — the page title |
| `Telefoonnummer` | **Phone number** | Sender's WhatsApp number |
| `Bericht` | **Text** (rich text) | Full incoming message |
| `Kanaal` | **Select** | Must have option `WhatsApp` |
| `Status` | **Select** | Must have option `Nieuw` |
| `Datum binnenkomst` | **Date** | |
| `AI reply verstuurd` | **Checkbox** | |

> **Tip:** If a column type in your database differs from the table above (e.g. `Telefoonnummer` is Text instead of Phone number), open the **Create Notion Lead** node and change the `type` of that property to `rich_text`.

---

## Activate

Toggle the workflow to **Active** (top-right in the workflow editor). The webhook URL becomes live immediately.

Send a test WhatsApp message to your Twilio sandbox number and check:
- n8n execution history shows a successful run
- A new page appears in your Notion Leads database
- You receive the AI-generated reply on WhatsApp

---

## How the 3-day follow-up works

After sending the initial reply, the workflow pauses for 72 hours using n8n's **Wait** node. n8n persists the full execution context to its database during this wait — no extra storage needed.

When the wait expires, it re-fetches the Notion page and checks if the `Status` is still `Nieuw`. If your team has updated the status (e.g. to `In behandeling` or `Afgehandeld`), the workflow ends silently. If nobody has touched it, the follow-up WhatsApp is sent automatically.

> **Requirement:** n8n must be running continuously for the Wait node to resume on schedule. This works out of the box on [n8n.cloud](https://n8n.cloud) or any always-on self-hosted instance.

---

## Node reference

| # | Node name | Type | Purpose |
|---|---|---|---|
| 1 | WhatsApp Webhook | `n8n-nodes-base.webhook` | Receives Twilio POST, holds response until TwiML is ready |
| 2 | Respond to Twilio | `n8n-nodes-base.respondToWebhook` | Returns empty `<Response/>` TwiML so Twilio gets an immediate 200 |
| 3 | Call Claude API | `n8n-nodes-base.httpRequest` | Calls Anthropic API with `claude-sonnet-4-20250514`, asks for Dutch reply + name extraction |
| 4 | Parse Claude Response | `n8n-nodes-base.code` | Extracts `naam` and `reply` from Claude's JSON response, with fallback on parse errors |
| 5 | Create Notion Lead | `n8n-nodes-base.notion` | Creates new page in Leads database with all 7 fields |
| 6 | Send WhatsApp Reply | `n8n-nodes-base.twilio` | Sends AI-generated Dutch reply to the customer |
| 7 | Wait 3 Days | `n8n-nodes-base.wait` | Suspends execution for 72 hours |
| 8 | Get Notion Lead | `n8n-nodes-base.notion` | Re-fetches the lead page to get the current status |
| 9 | Check Status | `n8n-nodes-base.if` | Routes: `true` if Status is still `Nieuw`, `false` otherwise |
| 10 | Send Follow-up WhatsApp | `n8n-nodes-base.twilio` | Sends Dutch follow-up message if lead is still unhandled |
