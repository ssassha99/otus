/* global describe test expect*/
// @ts-expect-error TS(2451): Cannot redeclare block-scoped variable 'userAPI'.
const userAPI = require('../framework/services/apiBooks.js')
// @ts-expect-error TS(2451): Cannot redeclare block-scoped variable 'userData'.
const userData = require('../framework/fixtures/users.js')

// @ts-expect-error TS(2582): Cannot find name 'describe'. Do you need to instal... Remove this comment to see the full error message
describe('Тесты для https://bookstore.demoqa.com', () => {
    // @ts-expect-error TS(2582): Cannot find name 'test'. Do you need to install ty... Remove this comment to see the full error message
    test('Создание пользователя c ошибкой, логин уже используется', async () => {
        const response = await userAPI.createUser(userData.existingUser)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(response.status).toBe(406)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(response.data.message).toBe('User exists!')
    }, 10000)
    // @ts-expect-error TS(2582): Cannot find name 'test'. Do you need to install ty... Remove this comment to see the full error message
    test('Создание пользователя c ошибкой, пароль не подходит', async () => {
        const response = await userAPI.createUser(userData.wrongPassword)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(response.status).toBe(400)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(response.data.message).toBe(
            "Passwords must have at least one non alphanumeric character, one digit ('0'-'9'), one uppercase ('A'-'Z'), one lowercase ('a'-'z'), one special character and Password must be eight characters or longer."
        )
    }, 10000)

    // @ts-expect-error TS(2582): Cannot find name 'test'. Do you need to install ty... Remove this comment to see the full error message
    test('Создание пользователя успешно', async () => {
        const response = await userAPI.createUser(userData.uniqueUserName)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(response.status).toBe(201)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(response.statusText).toBe('Created')
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(response.data.username).toBe(userData.uniqueUserName.userName)
    }, 10000)

    // @ts-expect-error TS(2582): Cannot find name 'test'. Do you need to install ty... Remove this comment to see the full error message
    test('Генерация токена с ошибкой', async () => {
        const response = await userAPI.generateToken(userData.wrongPasswordForExistingUser)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(response.data.token).toBe(null)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(response.data.status).toBe('Failed')
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(response.data.result).toBe('User authorization failed.')
    }, 10000)

    // @ts-expect-error TS(2582): Cannot find name 'test'. Do you need to install ty... Remove this comment to see the full error message
    test('Генерация токена успешно', async () => {
        const response = await userAPI.generateToken(userData.existingUser)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(response.data.token).not.toBe(null)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(response.data.status).toBe('Success')
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(response.data.result).toBe('User authorized successfully.')
    }, 10000)
})
