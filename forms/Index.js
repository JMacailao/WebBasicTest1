/* Index.js - made by WebBasic */
/* ===== GENERATED: rewritten by WebBasic on every save ===== */
(function () {
  'use strict';
  var Form = WB.form('Index');
  var pnl1 = Form.ctl('pnl1');
  var lbl1 = Form.ctl('lbl1');
  var UserName = Form.ctl('UserName');
  var txt1 = Form.ctl('txt1');
  var Password = Form.ctl('Password');
  var txt2 = Form.ctl('txt2');
  var Login = Form.ctl('Login');
  var pnl2 = Form.ctl('pnl2');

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


  /* ===== EVENT WIRING (generated) ===== */
  WB.wire(pnl1, 'Click', typeof pnl1_Click === 'function' ? pnl1_Click : null, 'click');
  WB.wire(lbl1, 'Click', typeof lbl1_Click === 'function' ? lbl1_Click : null, 'click');
  WB.wire(txt2, 'TextChanged', typeof txt2_TextChanged === 'function' ? txt2_TextChanged : null, 'input');
  WB.wire(Login, 'Click', typeof Login_Click === 'function' ? Login_Click : null, 'click');

})();
