sap.ui.define([
    'sap/ui/core/mvc/Controller'
], function(Controller) {
    'use strict';
    return Controller.extend("practice.sap.fiori.controller.Main",{
        onInit: function(){
            this.oView = this.getView(); //global variable
        },
        //Ctrl+Slash /
        //oView: this.getView(),
        name: "Ananya",
        onReload: function(){
            
            //Get the view object, from that get Control Object
            //Set the value becuase there is a value property
            this.oView.byId("idEmpId").setValue("100");
            this.oView.byId("idEmpName").setValue(this.name);
            this.oView.byId("idEmpSal").setValue("9500");
            this.oView.byId("idCurr").setValue("USD");
        }
    });
});