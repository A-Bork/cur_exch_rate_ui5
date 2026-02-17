sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/demo/curexchrate/projectcurexchrate/test/integration/pages/currencyExchangeRatesList",
	"com/demo/curexchrate/projectcurexchrate/test/integration/pages/currencyExchangeRatesObjectPage"
], function (JourneyRunner, currencyExchangeRatesList, currencyExchangeRatesObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/demo/curexchrate/projectcurexchrate') + '/test/flp.html#app-preview',
        pages: {
			onThecurrencyExchangeRatesList: currencyExchangeRatesList,
			onThecurrencyExchangeRatesObjectPage: currencyExchangeRatesObjectPage
        },
        async: true
    });

    return runner;
});

