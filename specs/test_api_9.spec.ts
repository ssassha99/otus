/* global describe test expect*/
const user = require('../framework/services/usersController')
const booksSchema = require('../framework/schema/bookSchema')
const Ajv = require("ajv")

const ajv = new Ajv();

const booksValidate = ajv.compile(booksSchema.bookSchema)

// @ts-expect-error TS(2582): Cannot find name 'describe'. Do you need to instal... Remove this comment to see the full error message
describe('Тесты для https://bookstore.demoqa.com', () => {
    // @ts-expect-error TS(2582): Cannot find name 'test'. Do you need to install ty... Remove this comment to see the full error message
    test('Успешное создание книги', async () => {
        const newUser = new user('testUser')
        await newUser.create()
        await newUser.getToken()
        await newUser.addBooks('9781593277574')
        const data = await newUser.getInfo()
        const isValid = booksValidate(data.books)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(isValid).toBe(true)
        const book = data.books.find((el: any) => el.isbn === '9781593277574')
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(book.isbn).toBe('9781593277574')
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(book.title).toBe('Understanding ECMAScript 6')
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(book.subTitle).toBe('The Definitive Guide for JavaScript Developers')
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(book.publisher).toBe('No Starch Press')
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(book.pages).toBe(352)
    }, 10000)
    // @ts-expect-error TS(2582): Cannot find name 'test'. Do you need to install ty... Remove this comment to see the full error message
    test('Неуспешное создание книги', async () => {
        const newUser = new user('testUser')
        await newUser.create()
        await newUser.getToken()
        await newUser.addBooks('9781593277572')
        const data = await newUser.getInfo()
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(data.books).toHaveLength(0)
    }, 10000)
    // @ts-expect-error TS(2582): Cannot find name 'test'. Do you need to install ty... Remove this comment to see the full error message
    test('Успешное обновление книги', async () => {
        const newUser = new user('testUser')
        await newUser.create()
        await newUser.getToken()
        await newUser.addBooks('9781593277574')
        let data = await newUser.getInfo()
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(data.books).toHaveLength(1)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(data.books.find((el: any) => el.isbn === '9781593277574').title).toBe('Understanding ECMAScript 6')
        await newUser.changeBook('9781593277574', '9781491950296')
        data = await newUser.getInfo()
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(data.books).toHaveLength(1)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(data.books.find((el: any) => el.isbn === '9781491950296').title).toBe('Programming JavaScript Applications')
    }, 10000)
    // @ts-expect-error TS(2582): Cannot find name 'test'. Do you need to install ty... Remove this comment to see the full error message
    test('Неуспешное обновление книги', async () => {
        const newUser = new user('testUser')
        await newUser.create()
        await newUser.getToken()
        await newUser.addBooks('9781593277574')
        let data = await newUser.getInfo()
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(data.books).toHaveLength(1)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(data.books.find((el: any) => el.isbn === '9781593277574').title).toBe('Understanding ECMAScript 6')
        await newUser.changeBook('9781593277574', '9781491950299')
        data = await newUser.getInfo()
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(data.books).toHaveLength(1)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(data.books.find((el: any) => el.isbn === '9781593277574').title).toBe('Understanding ECMAScript 6')
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(data.books.find((el: any) => el.isbn === '9781491950299')).toBeUndefined()
    }, 10000)
    // @ts-expect-error TS(2582): Cannot find name 'test'. Do you need to install ty... Remove this comment to see the full error message
    test('Успешное удаление книги', async () => {
        const newUser = new user('testUser')
        await newUser.create()
        await newUser.getToken()
        await newUser.addBooks('9781593277574')
        let data = await newUser.getInfo()
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(data.books).toHaveLength(1)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(data.books.find((el: any) => el.isbn === '9781593277574').title).toBe('Understanding ECMAScript 6')
        await newUser.deleteBook('9781593277574')
        data = await newUser.getInfo()
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(data.books).toHaveLength(0)
        // @ts-expect-error TS(2304): Cannot find name 'expect'.
        expect(data.books.find((el: any) => el.isbn === '9781593277574')).toBeUndefined()
    }, 10000)
})
