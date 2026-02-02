const LNAME = 'last';
const FNAME = 'first';
const TUMBNAIL = 'thumbnail';
const CITY = 'city';
const STATE = 'state';


class user {
    mainUser;
    constractor() {
        this.mainUser = { friendsList: [] }

    }
    setUserDetails(usersData) {
        this.mainUser.fname = usersData.results[0].name[FNAME];
        this.mainUser.lname = usersData.results[0].name[LNAME];
        this.mainUser.picture = usersData.results[0].picture[TUMBNAIL];
        this.mainUser.city = usersData.results[0].location[CITY];
        this.mainUser.state = usersData.results[0].location[STATE];
        this._setUserFriends(usersData);

    }
    getUserDetails() {
        return this.mainUser;
    }
    getUserFriendList() {
        return this.mainUser.friendsList;

    }
    _setUserFriends(usersData) {
        for (const user of usersData.results) {
            if (user.name[FNAME] !== this.mainUser.fname && user.name[LNAME] !== this.mainUser.lname) {
                this.mainUser.friendsList.push(`${FNAME} ${LNAME}`);
            }

        }
    }
}