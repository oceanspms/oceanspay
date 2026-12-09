/* Approved launch-day footer change. Recognition status is deliberately unaffected. */
(function () {
  'use strict';
  var launch = Date.parse('2027-01-16T00:00:00Z');
  if (Date.now() >= launch) {
    document.querySelectorAll('[data-launch-status]').forEach(function (label) {
      label.remove();
    });
  }
  document.querySelectorAll('[data-publish-after]').forEach(function (link) {
    if (Date.now() >= Date.parse(link.getAttribute('data-publish-after') + 'T00:00:00Z')) {
      link.hidden = false;
    }
  });
}());
