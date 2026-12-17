# Changelog

## v1.0.0 (2026-12-16)

First release. Fires jivochat_chat on JivoChat's own callbacks (open, close, first message, contact form, agent accepted, call started). Wraps the callbacks so the site's own still run, one copy when the tag fires twice, short dedupe.
