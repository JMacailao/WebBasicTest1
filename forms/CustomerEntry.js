/* CustomerEntry.js - made by WebBasic */
/* ===== GENERATED: rewritten by WebBasic on every save ===== */
(function () {
  'use strict';
  var Form = WB.form('CustomerEntry');
  var grpOptions = Form.ctl('grpOptions');
  var lblName = Form.ctl('lblName');
  var txtName = Form.ctl('txtName');
  var lblEmail = Form.ctl('lblEmail');
  var txtEmail = Form.ctl('txtEmail');
  var lblType = Form.ctl('lblType');
  var cboType = Form.ctl('cboType');
  var chkNewsletter = Form.ctl('chkNewsletter');
  var chkVip = Form.ctl('chkVip');
  var picCustomer = Form.ctl('picCustomer');
  var dgvCustomers = Form.ctl('dgvCustomers');
  var btnNew = Form.ctl('btnNew');
  var btnSave = Form.ctl('btnSave');
  var btnDelete = Form.ctl('btnDelete');

  /* ===== YOUR CODE: kept exactly as you write it ===== */
  async function Form_Load(sender, e) {
    txtName.focus();
  }

  async function btnSave_Click(sender, e) {
    if (txtName.text.trim() === '') {
      await MessageBox.show('Please type the customer name.', 'Missing info');
      return;
    }
    await Form.save('customers');
    dgvCustomers.dataSource = await data.list('customers');
    MessageBox.show('Customer saved.', 'Save');
  }

  function btnNew_Click(sender, e) {
    Form.clear('customers');
    txtName.focus();
  }

  async function btnDelete_Click(sender, e) {
    if (!(await MessageBox.confirm('Delete this customer?', 'Delete'))) return;
    await Form.remove('customers');
    dgvCustomers.dataSource = await data.list('customers');
  }

  function dgvCustomers_CellClick(sender, e) {
    Form.setRecord(e.row, 'customers');
  }

  /* ===== EVENT WIRING (generated) ===== */
  WB.wire(dgvCustomers, 'CellClick', typeof dgvCustomers_CellClick === 'function' ? dgvCustomers_CellClick : null, 'cellclick');
  WB.wire(btnNew, 'Click', typeof btnNew_Click === 'function' ? btnNew_Click : null, 'click');
  WB.wire(btnSave, 'Click', typeof btnSave_Click === 'function' ? btnSave_Click : null, 'click');
  WB.wire(btnDelete, 'Click', typeof btnDelete_Click === 'function' ? btnDelete_Click : null, 'click');
  WB.ready(async function () {
    dgvCustomers.dataSource = await data.list('customers');
    if (typeof Form_Load === 'function') await Form_Load(Form, {});
  });
})();
