sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'com.demo.curexchrate.projectcurexchrate',
            componentId: 'currencyExchangeRatesList',
            contextPath: '/currencyExchangeRates/Set'
        },
        CustomPageDefinitions
    );
});