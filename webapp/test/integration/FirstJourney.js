sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onThecurrencyExchangeRatesList.iSeeThisPage();
            Then.onThecurrencyExchangeRatesList.onTable().iCheckColumns(1, {"p_from_currency":{"header":"From Currency"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onThecurrencyExchangeRatesList.onFilterBar().iExecuteSearch();
            
            Then.onThecurrencyExchangeRatesList.onTable().iCheckRows();

            When.onThecurrencyExchangeRatesList.onTable().iPressRow(0);
            Then.onThecurrencyExchangeRatesObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});