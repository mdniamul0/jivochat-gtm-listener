# JivoChat GTM Event Listener

**Free Google Tag Manager listener for JivoChat tracking.** It fires a `jivochat_chat` event when the chat opens or closes, when a visitor starts a new chat, fills in the contact form, when an agent accepts the chat and when a call starts, so you can track JivoChat leads in GA4, Google Ads and Meta.

![JivoChat GTM Event Listener](docs/banner.png)

**Full guide, install video and copy button:** https://mdniamul.com/gtm-event-listeners/jivochat-gtm-listener/

---

## What it does

JivoChat calls global callback functions on your page (`jivo_onOpen`, `jivo_onMessageSent`, `jivo_onIntroduction` and more). This listener wraps them and pushes one clean event:

```js
{
  event: 'jivochat_chat',
  chat_action: 'message_sent', // chat_opened, chat_closed, message_sent, contacts_added, agent_accepted, call_started
  page_path: '/pricing/'
}
```

Built-in safety:

- Wraps the callbacks instead of replacing them, so the site's own `jivo_on...` functions keep running, even when they are set after the tag
- One copy only when the tag fires twice
- The same action twice within one second counts once
- Never sends what people type

## Install in 6 steps

1. Keep the JivoChat widget code or plugin on your site.
2. **GTM → Tags → New → Custom HTML.** Paste [`jivochat-gtm-listener.html`](jivochat-gtm-listener.html). Trigger: **All Pages**.
3. **Triggers → New → Custom Event**, event name `jivochat_chat`. For leads add `chat_action equals message_sent` or `contacts_added`.
4. **Variables → New → Data Layer Variable**: `chat_action`.
5. Fire your **GA4 event** (for example `generate_lead`), **Google Ads conversion** or **Meta Pixel** `Contact` event on the lead trigger.
6. **Preview** in a private window, open the chat, send a message, then **Publish**.

## Files

| File | What it is |
|---|---|
| `jivochat-gtm-listener.html` | Ready to paste into a GTM Custom HTML tag |
| `jivochat-gtm-listener.js` | Same code without the `<script>` tags |
| `examples/sample-datalayer-output.json` | What the push looks like |

## Videos

- Install the free code: https://mdniamul.com/gtm-event-listeners/jivochat-gtm-listener/#install-video
- What the advanced version collects: https://mdniamul.com/gtm-event-listeners/jivochat-gtm-listener/#advanced

## Need more data? Advanced version

The **advanced version** also tracks agent replies and calls, and picks up the email, phone and name the visitor gives in JivoChat (plain and SHA-256 hashed), plus chat mode, the UTM values JivoChat saved, 17 ad click IDs, first-party cookies (`_ga`, `_fbp`, `_fbc`, `_gcl_au` and more), visitor location and a unique `event_id`. Ready for Google Ads Enhanced Conversions, Meta CAPI, TikTok Events API and server-side GTM.

It comes with a setup video, a PDF guide and a GTM import file in your client portal. Price on request:

- WhatsApp: https://api.whatsapp.com/send?phone=8801776485758
- Book a call: https://calendly.com/mdniamul
- All listeners: https://mdniamul.com/gtm-event-listeners/

Using another chat tool? See the [Smartsupp](https://mdniamul.com/gtm-event-listeners/smartsupp-gtm-listener/), [Zendesk Chat](https://mdniamul.com/gtm-event-listeners/zendesk-chat-gtm-listener/) and [Crisp Chat](https://mdniamul.com/gtm-event-listeners/crisp-chat-gtm-listener/) listeners. Want it done for you? See my [Google Ads tracking specialist](https://mdniamul.com/google-ads-tracking-specialist/) and [server-side tracking service](https://mdniamul.com/server-side-tracking-service/) pages.

## Troubleshooting

- **No event:** the JivoChat widget is not on the page, or GTM does not load.
- **message_sent missing:** the visitor already has chat history. JivoChat reports only the first message of a new chat. Test in a private window.
- **Two events:** an older JivoChat tracking script is still live. Keep one.

## About

Built by **[MD Niamul](https://mdniamul.com)**, GoHighLevel & AI Agent Automation, Marketing Attribution and Server-Side Tracking Specialist. Founder of Digital Soldier Agency and official Stape partner.

[Website](https://mdniamul.com) · [Free GTM listeners](https://mdniamul.com/gtm-event-listeners/) · [Book a call](https://calendly.com/mdniamul) · [LinkedIn](https://linkedin.com/in/mdniamul)

## License

MIT. Free to use on your own and your clients' sites. See [LICENSE](LICENSE). JivoChat is a trademark of its owner. This project is not made by JivoChat.
