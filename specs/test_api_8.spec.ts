/* global describe test expect*/
// @ts-expect-error TS(2451): Cannot redeclare block-scoped variable 'userAPI'.
const userAPI = require('../framework/services/apiBooks.js')
// @ts-expect-error TS(2451): Cannot redeclare block-scoped variable 'userData'.
const userData = require('../framework/fixtures/users.js')

// @ts-expect-error TS(2582): Cannot find name 'describe'. Do you need to instal... Remove this comment to see the full error message
describe('Тесты для https://bookstore.demoqa.com', () => {
    // @ts-expect-error TS(2582): Cannot find name 'test'. Do you need to install ty... Remove this comment to see the full error message
    test('Успешная авторизация пользователя', async () => {
        const response = await userAPI.authorize(userData.existingUser)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(response.status).toBe(200)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(response.data).toBe(true)
    }, 10000)
    // @ts-expect-error TS(2582): Cannot find name 'test'. Do you need to install ty... Remove this comment to see the full error message
    test('Неуспешная авторизация с плохим запросом', async () => {
        const response = await userAPI.authorize(userData.badUser)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(response.status).toBe(400)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(response.data.message).toBe('UserName and Password required.')
    }, 10000)
    // @ts-expect-error TS(2582): Cannot find name 'test'. Do you need to install ty... Remove this comment to see the full error message
    test('Успешное удаление пользователя', async () => {
        const userID = (await userAPI.createUser(userData.uniqueUserName)).data.userID
        const token = (await userAPI.generateToken(userData.uniqueUserName)).data.token
        const response = await userAPI.deleteUser(userID, token)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(response.status).toBe(204)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(response.data).toBe('')
    }, 10000)
    // @ts-expect-error TS(2582): Cannot find name 'test'. Do you need to install ty... Remove this comment to see the full error message
    test('Неуспешное удаление пользователя', async () => {
        const userID = (await userAPI.createUser(userData.uniqueUserName)).data.userID
        const response = await userAPI.deleteUser(userID)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(response.status).toBe(401)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(response.data.message).toBe('User not authorized!')
    }, 10000)
    // @ts-expect-error TS(2582): Cannot find name 'test'. Do you need to install ty... Remove this comment to see the full error message
    test('Успешное получение информации о пользователе', async () => {
        const userID = (await userAPI.createUser(userData.uniqueUserNameForGetingInformation_1)).data.userID
        const token = (await userAPI.generateToken(userData.uniqueUserNameForGetingInformation_1)).data.token
        const response = await userAPI.getUser(userID, token)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(response.status).toBe(200)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(response.data.userId).toBe(userID)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(response.data.username).toBe(userData.uniqueUserNameForGetingInformation_1.userName)
    }, 10000)
    // @ts-expect-error TS(2582): Cannot find name 'test'. Do you need to install ty... Remove this comment to see the full error message
    test('Неуспешное получение информации о пользователе', async () => {
        const userID = (await userAPI.createUser(userData.uniqueUserNameForGetingInformation_2)).data.userID
        const response = await userAPI.getUser(userID)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(response.status).toBe(401)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(response.data.message).toBe('User not authorized!')
    }, 10000)
})
