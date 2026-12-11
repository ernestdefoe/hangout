import Extend from 'flarum/common/extenders';
import MailNotification from './MailNotification';

export default [
  new Extend.Routes().add('hangout', '/hangout', () => import('./world').then(async (w) => (await w.loadCore(), { default: w.HangoutPage }))),
  new Extend.Notification().add('hangoutMail', MailNotification),
];
