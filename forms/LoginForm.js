/* LoginForm.js - made by WebBasic */
/* ===== GENERATED: rewritten by WebBasic on every save ===== */
(function () {
  'use strict';
  var Form = WB.form('LoginForm');
  var pnlSignIn = Form.ctl('pnlSignIn');
  var lblTitle = Form.ctl('lblTitle');
  var lblEmail = Form.ctl('lblEmail');
  var txtEmail = Form.ctl('txtEmail');
  var lblPassword = Form.ctl('lblPassword');
  var txtPassword = Form.ctl('txtPassword');
  var btnSignIn = Form.ctl('btnSignIn');
  var lnkSignUp = Form.ctl('lnkSignUp');
  var lblMessage = Form.ctl('lblMessage');

  /* ===== YOUR CODE: kept exactly as you write it ===== */
  /* Sign-in works with your database: Supabase Auth, Firebase Auth, or PHP sessions (MariaDB/XAMPP).
     With no database it accepts any email and password, for testing. */
  function Form_Load(sender, e) {
    txtEmail.focus();
  }

  function nextForm() {
    return (Form.args && Form.args.next) || 'Form1';
  }

  async function btnSignIn_Click(sender, e) {
    lblMessage.text = '';
    try {
      await auth.signIn(txtEmail.text, txtPassword.text);
      Form.open(nextForm());
    } catch (err) {
      lblMessage.text = err.message;
    }
  }

  async function lnkSignUp_Click(sender, e) {
    e.preventDefault();
    lblMessage.text = '';
    try {
      await auth.signUp(txtEmail.text, txtPassword.text);
      Form.open(nextForm());
    } catch (err) {
      lblMessage.text = err.message;
    }
  }

  function txtEmail_KeyDown(sender, e) {
    if (e.key === 'Enter') btnSignIn_Click();
  }

  /* ===== EVENT WIRING (generated) ===== */
  WB.wire(txtEmail, 'KeyDown', typeof txtEmail_KeyDown === 'function' ? txtEmail_KeyDown : null, 'keydown');
  WB.wire(txtPassword, 'KeyDown', typeof txtEmail_KeyDown === 'function' ? txtEmail_KeyDown : null, 'keydown');
  WB.wire(btnSignIn, 'Click', typeof btnSignIn_Click === 'function' ? btnSignIn_Click : null, 'click');
  WB.wire(lnkSignUp, 'Click', typeof lnkSignUp_Click === 'function' ? lnkSignUp_Click : null, 'click');
  WB.ready(async function () {
    if (typeof Form_Load === 'function') await Form_Load(Form, {});
  });
})();
