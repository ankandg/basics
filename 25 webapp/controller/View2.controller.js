sap.ui.define([
    'emc/hr/payroll/controller/BaseController'
], function(Controller) {
    'use strict';
    return Controller.extend("emc.hr.payroll.controller.View2",{
        onInit: function(){
            //Step 1: Get The Router Object
            this.oRouter = this.getOwnerComponent().getRouter();
            //We forefully pass this pointer to herculis (event handler)
            this.oRouter.getRoute("detail").attachPatternMatched(this.herculis, this);
        },
        herculis: function(oEvent){
            var sPath = this.extractPath(oEvent);
            this.getView().bindElement(sPath); // binding with /fruits/4 -
        },
        onBack: function(){
            this.getView().getParent().to("idView1");
        }

    });
});