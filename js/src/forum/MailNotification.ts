import app from 'flarum/forum/app';
import Notification from 'flarum/forum/components/Notification';
import username from 'flarum/common/helpers/username';

/** "<name> sent you Hangout mail": opens the mail tab. */
export default class MailNotification extends Notification {
  icon() {
    return 'fas fa-envelope';
  }
  href() {
    return app.route('hangout') + '?tab=mail';
  }
  content() {
    const from = (this.attrs.notification as any).fromUser();
    return app.translator.trans('ernestdefoe-hangout.forum.notification.mail', { username: from ? username(from) : '' });
  }
  excerpt() {
    return null;
  }
}
