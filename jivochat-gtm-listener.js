/* JivoChat listener by MD Niamul - mdniamul.com */
/* Free basic version. Pushes one jivochat_chat event when the chat opens or
   closes, the visitor sends the first message, fills in the contact form,
   an agent accepts the chat or a call is requested. It never sends what
   people type. Works with callbacks the site already has: they keep running. */
(function () {
  if (window.__mdnJivoListener) return; // tag fired twice: keep one copy
  window.__mdnJivoListener = true;
  window.dataLayer = window.dataLayer || [];

  var EVENT = 'jivochat_chat';
  var last = {};

  function push(action) {
    var now = new Date().getTime();
    if (last[action] && now - last[action] < 1000) return; // same callback twice in a row
    last[action] = now;
    window.dataLayer.push({ event: EVENT, chat_action: action, page_path: location.pathname });
  }

  // JivoChat calls global functions like window.jivo_onOpen. Wrap them so the
  // site's own callbacks (set before or after this tag) still run.
  function hook(name, action) {
    var siteFn = typeof window[name] === 'function' ? window[name] : null;
    function ours() {
      try { push(action); } catch (e) {}
      if (siteFn) return siteFn.apply(this, arguments);
    }
    try {
      Object.defineProperty(window, name, {
        configurable: true,
        get: function () { return ours; },
        set: function (fn) { if (typeof fn === 'function' && fn !== ours) siteFn = fn; }
      });
    } catch (e) {
      window[name] = ours;
    }
  }

  hook('jivo_onOpen', 'chat_opened');
  hook('jivo_onClose', 'chat_closed');
  hook('jivo_onMessageSent', 'message_sent');       // first visitor message (no chat history)
  hook('jivo_onIntroduction', 'contacts_added');   // visitor filled in the contact form
  hook('jivo_onAccept', 'agent_accepted');
  hook('jivo_onCallStart', 'call_started');
})();
