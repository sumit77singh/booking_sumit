sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'sumit.manageorder',
            componentId: 'POSetObjectPage',
            contextPath: '/POSet'
        },
        CustomPageDefinitions
    );
});