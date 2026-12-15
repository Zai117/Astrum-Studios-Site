(function () {
  'use strict';
  
  /*Contact form*/
  var form = document.getElementById('contact-form');
  if (!form) {
    return;
  }

  var nameField = document.getElementById('name');
  var emailField = document.getElementById('email');
  var messageField = document.getElementById('message');
  var counter = document.getElementById('message-counter');
  var modal = document.getElementById('modal');
  var closeButton = document.getElementById('modal-close');
  var MAX_LENGTH = 500;
  var MIN_MESSAGE = 10;

  // Shows or clears an error and colours the field border; returns true when valid.
  function setStatus(field, errorId, message) {
    var errorBox = document.getElementById(errorId);
    errorBox.innerHTML = message;
    field.className = message === '' ? 'valid' : 'invalid';
    return message === '';
  }

  function checkName() {
    var value = nameField.value.replace(/^\s+|\s+$/g, '');
    return setStatus(nameField, 'name-error',
      value.length < 2 ? 'Please enter your name (at least 2 characters).' : '');
  }

  function checkEmail() {
    var value = emailField.value.replace(/^\s+|\s+$/g, '');
    var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return setStatus(emailField, 'email-error',
      pattern.test(value) ? '' : 'Please enter a valid email address, like name@example.com.');
  }

  function checkMessage() {
    var value = messageField.value.replace(/^\s+|\s+$/g, '');
    return setStatus(messageField, 'message-error',
      value.length < MIN_MESSAGE ? 'Please write at least ' + MIN_MESSAGE + ' characters.' : '');
  }

  // Live character counter, also trims text past the limit so the count never exceeds 500.
  function updateCounter() {
    if (messageField.value.length > MAX_LENGTH) {
      messageField.value = messageField.value.substring(0, MAX_LENGTH);
    }
    counter.innerHTML = messageField.value.length + ' / ' + MAX_LENGTH;
  }

  // Real-time validation
  nameField.onkeyup = nameField.onblur = checkName;
  emailField.onkeyup = emailField.onblur = checkEmail;
  messageField.onkeyup = function () {
    updateCounter();
    checkMessage();
  };
  messageField.onblur = checkMessage;

  // When submited, block the real submission, validate all fields, and open the modal if all pass.
  form.onsubmit = function (event) {
    var okName = checkName();
    var okEmail = checkEmail();
    var okMessage = checkMessage();

    if (event && event.preventDefault) {
      event.preventDefault();
    }

    if (okName && okEmail && okMessage) {
      modal.className = 'modal-overlay open';
      closeButton.focus();
    }
    return false;
  };

  // Close the modal and reset the form so it is ready for another message.
  function closeModal() {
    modal.className = 'modal-overlay';
    form.reset();
    nameField.className = emailField.className = messageField.className = '';
    updateCounter();
  }

  closeButton.onclick = closeModal;

  // Clicking the dark area outside the box, or pressing Escape, also closes the modal.
  modal.onclick = function (event) {
    if (event.target === modal) {
      closeModal();
    }
  };

  document.onkeydown = function (event) {
    if (event.keyCode === 27 && modal.className.indexOf('open') !== -1) {
      closeModal();
    }
  };
}());