/* Index.js - made by WebBasic */
/* ===== GENERATED: rewritten by WebBasic on every save ===== */
(function () {
  'use strict';
  var Form = WB.form('Index');
  var lbl1 = Form.ctl('lbl1');
  var div1 = Form.ctl('div1');
  var UserName = Form.ctl('UserName');
  var txt1 = Form.ctl('txt1');
  var Password = Form.ctl('Password');
  var txt2 = Form.ctl('txt2');
  var Login = Form.ctl('Login');
  var a1 = Form.ctl('a1');

  /* ===== YOUR CODE: kept exactly as you write it ===== */
  async function lbl1_Click(sender, e) {
  
  }

  function txt2_TextChanged(sender, e) {
  
  }

  async function pnl1_Click(sender, e) {
  
  }

  async function Login_Click(sender, e) {
    alert("Something went wrong!");
  }

  async function div1_Click(sender, e) {
  
  }

  async function Form_Load(sender, e) {
  
  }


  /* ===== EVENT WIRING (generated) ===== */
  WB.wire(lbl1, 'Click', typeof lbl1_Click === 'function' ? lbl1_Click : null, 'click');
  WB.wire(div1, 'Click', typeof div1_Click === 'function' ? div1_Click : null, 'click');
  WB.wire(txt2, 'TextChanged', typeof txt2_TextChanged === 'function' ? txt2_TextChanged : null, 'input');
  WB.wire(Login, 'Click', typeof Login_Click === 'function' ? Login_Click : null, 'click');
  WB.ready(async function () {
    if (typeof Form_Load === 'function') await Form_Load(Form, {});
  });
})();
