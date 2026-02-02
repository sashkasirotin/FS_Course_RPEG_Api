class userServiceGateway {

    constructor() {

    }
    getMainUser = async function (params) {
        try {
            const userResponse = await fetch('https://randomuser.me/api/?format=json').then(r => r.json());
            if (!userResponse) {
                throw new error('user call failed')
            }

            return { userResponse }
        } catch (error) {
            console.error("user api error")
            throw new error("api badGateway", error.status)
        }
    }

}