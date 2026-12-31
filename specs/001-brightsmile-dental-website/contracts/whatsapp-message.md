# Contract: WhatsApp Message

## Link

- With a number: `https://wa.me/<digits>?text=<encoded message>`
- Without a number: `https://wa.me/?text=<encoded message>`

`<digits>` holds the country code and number with no `+`, spaces or dashes. The message is encoded with
`encodeURIComponent`. The link opens in a new tab with `noopener,noreferrer`.

## Message

```text
Hello BrightSmile Dental, I would like to request an appointment.

Name: <name>
Service: <service name, or "Not sure">
Preferred date: <for example Monday, 4 January 2027>
Preferred time: <Morning or Afternoon>
Note: <note>
```

- The `Note` line is left out when there is no note.
- Letters in any language, emoji, `&`, `#`, `%`, `+` and line breaks arrive unchanged.
- Outer spaces are trimmed. Nothing else is altered.

## Behaviour

1. If anything is invalid, no link opens. Errors appear next to their fields and focus moves to the first one.
2. If everything is valid, the link opens once, and the message panel appears and is announced to screen readers.
3. The panel shows the message, a "Copy message" button and an "Open WhatsApp again" link.
4. The panel says the visitor must press send in WhatsApp, and that the clinic confirms by reply. It never says
   "sent", "booked" or "confirmed" about this request.
5. Nothing is logged, stored in the browser or sent anywhere else.
