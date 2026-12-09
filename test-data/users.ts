export const users = {

    // Valid login credentials
    validUser: {
        username: 'standard_user',
        password: 'secret_sauce'
    },

    // Invalid username
    invalidUsername: {
        username: 'invalid_user',
        password: 'secret_sauce'
    },

    // Invalid password
    invalidPassword: {
        username: 'standard_user',
        password: 'wrong_password'
    },

    // Locked-out user
    lockedOutUser: {
        username: 'locked_out_user',
        password: 'secret_sauce'
    },

    // Empty username
    emptyUsername: {
        username: '',
        password: 'secret_sauce'
    },

    // Empty password
    emptyPassword: {
        username: 'standard_user',
        password: ''
    },

    // Both fields empty
    emptyCredentials: {
        username: '',
        password: ''
    }

};