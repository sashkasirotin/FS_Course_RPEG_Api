class persistanceGatewayServie {

    constructor() {

    }
    load = function (userBasicInfo) {
        return localStorage.getItem(userBasicInfo);

    }
    save = function (userInfo) {
        localStorage.setItem(userInfo);

    }


}