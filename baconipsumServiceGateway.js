class beaconipsumServiceGateway {
    constructor() {

    }
    getBeaconipsumData = async function () {
        try {
            const response = await fetch(`https://baconipsum.com/api/?type=meat-and-filler&paras=5&format=json`).then(r => r.json());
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
let data = new beaconipsumServiceGateway();
console.log(data.getBeaconipsumData())