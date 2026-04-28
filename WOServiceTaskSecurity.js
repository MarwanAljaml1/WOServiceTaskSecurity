var WOServiceTaskSecurity = (function () {

    var ROLE_NAME = "CTK-Mobile-Technician";

    function onLoad(executionContext) {
        var formContext = executionContext.getFormContext();

        if (currentUserHasRole(ROLE_NAME)) {
            lockForm(formContext);
        }
    }

    function currentUserHasRole(roleName) {
        var roles = Xrm.Utility.getGlobalContext().userSettings.roles;
        var hasRole = false;

        roles.forEach(function (role) {
            if (role.name && role.name.toLowerCase() === roleName.toLowerCase()) {
                hasRole = true;
            }
        });

        return hasRole;
    }

    function lockForm(formContext) {
        formContext.ui.controls.forEach(function (control) {
            try {
                if (control && typeof control.setDisabled === "function") {
                    var controlType = control.getControlType();

                    if (
                        controlType !== "subgrid" &&
                        controlType !== "iframe" &&
                        controlType !== "webresource" &&
                        controlType !== "timelinewall" &&
                        controlType !== "notes"
                    ) {
                        control.setDisabled(true);
                    }
                }
            } catch (e) {
                console.log("Error locking control: " + e.message);
            }
        });
    }

    return {
        onLoad: onLoad
    };
})();