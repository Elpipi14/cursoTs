"use strict";
(function () {
    var Status;
    (function (Status) {
        Status[Status["Pending"] = 1] = "Pending";
        Status[Status["InProgress"] = 3] = "InProgress";
        Status[Status["Completed"] = 7] = "Completed";
    })(Status || (Status = {}));
    var currentStatus = Status.InProgress;
    console.log(currentStatus);
    console.log(Status);
})();
