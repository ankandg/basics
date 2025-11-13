sap.ui.define(['sap/ui/core/mvc/Controller'], function(Controller) {
  'use strict';
  return Controller.extend("ankan.hr.payroll.controller.View2", {
    onInit: function () {

    },

    toPrevious: function(){
      var oAppCon = this.getView().getParent();
      oAppCon.to("idView1");
    },
  });
});
