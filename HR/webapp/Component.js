sap.ui.define([
    'sap/ui/core/UIComponent'
], function(UIComponent) {
  'use strict';
  return UIComponent.extend("ankan.hr.payroll.Component", {
    metadata: {
      manifest: "json"
    },
    init: function () {
      // This line will call the base class constructor
      UIComponent.prototype.init.apply(this);
    },

    createContent: function () {
      var oView = sap.ui.view({
        viewName: "ankan.hr.payroll.view.App",
        id: "idAppView",
        type: "XML",
      });

      // here we are embading the view1 and view2 within the Container Controll of the App.view.xml,
      //for practice we are doing it in Component.js but will be seperated later
      // create view1 object
      var oView1 = sap.ui.view({
        viewName: "ankan.hr.payroll.view.View1",
        id: "idView1",
        type: "XML",
      });
      // create view2 object
      var oView2 = sap.ui.view({
        viewName: "ankan.hr.payroll.view.View2",
        id: "idView2",
        type: "XML",
      });
      // Get the app container control object from App.view.xml
      var oAppCon = oView.byId("appCon");
      // Inject the View1 and View2 inside the container
      oAppCon.addMasterPage(oView1).addDetailPage(oView2);
      return oView;
    },
  });


});
