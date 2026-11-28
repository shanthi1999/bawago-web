export interface ChannelText {
  tag: string;
  title: string;
}

export interface SupportMessages {
  eyebrow: string;
  title: string;
  description: string;
  hours: string;
  phone: ChannelText & { call: string };
  email: ChannelText & { meta: string; send: string; visit: string };
  chat: ChannelText & { text: string; live: string; start: string };
  complaint: {
    eyebrow: string;
    badge: string;
    regulator: string;
    office: string;
  };
  chatbot: {
    dialog: string;
    online: string;
    greeting: string;
    quickReplies: string[];
    human: string;
    open: string;
    close: string;
  };
}
