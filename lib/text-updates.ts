/**
 * Client text messages, as the website describes them.
 *
 * Today the firm's texts go out from its regular phone number. The firm has
 * applied for a branded sender (RCS), which shows the Illinois Estate Law name
 * and logo at the top of the text. The website may only say so once U.S.
 * carriers have approved the sender AND the client portal sends through it.
 *
 * When both are true, set BRANDED_TEXTS_LIVE=on for the website and redeploy.
 * The Why We're Different page then switches its wording and its picture.
 */
export const BRANDED_TEXTS_LIVE: boolean = process.env.BRANDED_TEXTS_LIVE === 'on';

export const TEXT_UPDATES_URL = 'https://portal.illinoisestatelaw.com/text-updates';

export const TEXT_UPDATES_SMALL_PRINT =
  'Text updates are optional and are not a condition of hiring the firm. Message frequency varies. Msg & data rates may apply. Reply HELP for help or STOP to opt out.';

export const TEXTS_COPY = BRANDED_TEXTS_LIVE
  ? {
      title: 'Case updates by text, with our name on them',
      body: 'Ask for text updates and we can text you about your case. On phones that support it, our name and logo appear at the top of the conversation, so you can see it is Illinois Estate Law before you open it.',
      point: 'Our name and logo at the top, on phones that support it',
    }
  : {
      title: 'Case updates by text message',
      body: 'Ask for text updates and we can text you about your case from our own phone lines. Court date reminders start with our name, so you know who is writing.',
      point: 'Court date reminders come from (312) 373-0731, the number you call us on',
    };
