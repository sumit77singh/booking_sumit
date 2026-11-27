sap.ui.require(
    [
        'sap/fe/test/JourneyRunner',
        'sumit/manageorder/test/integration/FirstJourney',
		'sumit/manageorder/test/integration/pages/POSetList',
		'sumit/manageorder/test/integration/pages/POSetObjectPage',
		'sumit/manageorder/test/integration/pages/POItemSetObjectPage'
    ],
    function(JourneyRunner, opaJourney, POSetList, POSetObjectPage, POItemSetObjectPage) {
        'use strict';
        var JourneyRunner = new JourneyRunner({
            // start index.html in web folder
            launchUrl: sap.ui.require.toUrl('sumit/manageorder') + '/index.html'
        });

       
        JourneyRunner.run(
            {
                pages: { 
					onThePOSetList: POSetList,
					onThePOSetObjectPage: POSetObjectPage,
					onThePOItemSetObjectPage: POItemSetObjectPage
                }
            },
            opaJourney.run
        );
    }
);