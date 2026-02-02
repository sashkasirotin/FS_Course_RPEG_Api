class kanyeQuoteservicegateway {
    constructor() {

    }
    getKanyeQuateData = async function () {
        try {
            const response = await fetch(`https://api.kanye.rest/`).then(r => r.json());
            if (!response) {
                throw new error('user call failed')
            }

            return { response }
        } catch (error) {
            console.error("user api error")
            throw new error("api badGateway", error.status)
        }
    }
}