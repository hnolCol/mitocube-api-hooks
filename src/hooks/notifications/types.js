

/**
 * @typedef NotificationEmail
 * @type {Object}
 * @property {String} tag
 * @property {String} email
 * @property {String[]} events - the fixed events the address is subscribed to
 * @property {String} user_tag - the admin that added the address
 * @property {Number} created_at
 */

/**
 * @typedef NotificationEvent
 * @type {Object}
 * @property {String} event
 * @property {String} label
 */

/**
 * @typedef NotificationEventText
 * @type {Object}
 * @property {String} event
 * @property {String} subject - may contain placeholders like {title}, {state}, {url}
 * @property {String} body - may contain placeholders like {title}, {state}, {url}
 */


export default {}
