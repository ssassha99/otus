// services/apiClient.js
const axios = require('axios')
// @ts-expect-error TS(2451): Cannot redeclare block-scoped variable 'URL'.
const URL = require('../config/books')

// Создаем инстанс, чтобы не писать validateStatus: null в каждом запросе
const apiClient = axios.create({
    validateStatus: null,
    timeout: 10000
})

class UserAPI {
    // Авторизация
    async authorize(user: any) {
        // @ts-expect-error TS(2339): Property 'BASE_URL' does not exist on type '{ new ... Remove this comment to see the full error message
        return apiClient.post(`${URL.BASE_URL}${URL.ENDPOINTS.AUTHORIZED}`, user)
    }
    // Создание пользователя
    async createUser(user: any) {
        // @ts-expect-error TS(2339): Property 'BASE_URL' does not exist on type '{ new ... Remove this comment to see the full error message
        return apiClient.post(`${URL.BASE_URL}${URL.ENDPOINTS.USER}`, user)
    }
    // Генерация токена
    async generateToken(user: any) {
        // @ts-expect-error TS(2339): Property 'BASE_URL' does not exist on type '{ new ... Remove this comment to see the full error message
        return apiClient.post(`${URL.BASE_URL}${URL.ENDPOINTS.GENERATE_TOKEN}`, user)
    }
    // Удаление пользователя
    async deleteUser(userId: any, token: any) {
        const config = token
            ? {
                  headers: { Authorization: `Bearer ${token}` }
              }
            : {}
        // @ts-expect-error TS(2339): Property 'BASE_URL' does not exist on type '{ new ... Remove this comment to see the full error message
        return apiClient.delete(`${URL.BASE_URL}${URL.ENDPOINTS.USER}/${userId}`, config)
    }
    // Получение информации о пользователе
    async getUser(userId: any, token: any) {
        const config = token
            ? {
                  headers: { Authorization: `Bearer ${token}` }
              }
            : {}
        // @ts-expect-error TS(2339): Property 'BASE_URL' does not exist on type '{ new ... Remove this comment to see the full error message
        return apiClient.get(`${URL.BASE_URL}${URL.ENDPOINTS.USER}/${userId}`, config)
    }
    //Добавление книги пользователю
    async addBook(userId: any, token: any, isbn: any) {
        const config = token
            ? {
                  headers: { Authorization: `Bearer ${token}` }
              }
            : {}
        return apiClient.post(
            // @ts-expect-error TS(2339): Property 'BASE_URL' does not exist on type '{ new ... Remove this comment to see the full error message
            `${URL.BASE_URL}${URL.ENDPOINTS.BOOKS}`,
            {
                userId: userId,
                collectionOfIsbns: [
                    {
                        isbn: isbn
                    }
                ]
            },
            config
        )
    }
    //Получении информации о книги
    async getBookInfo(isbn: any) {
        // @ts-expect-error TS(2339): Property 'BASE_URL' does not exist on type '{ new ... Remove this comment to see the full error message
        return apiClient.get(`${URL.BASE_URL}${URL.ENDPOINTS.BOOK}?ISBN=${isbn}`)
    }
    //Удаление книги
    async deleteBook(userId: any, token: any, isbn: any) {
        // @ts-expect-error TS(2339): Property 'BASE_URL' does not exist on type '{ new ... Remove this comment to see the full error message
        return apiClient.delete(`${URL.BASE_URL}${URL.ENDPOINTS.BOOK}`, {
            headers: token ? { Authorization: `Bearer ${token}` } : {},
            data: {
                isbn: isbn,
                userId: userId
            }
        })
    }
    //Замена книги
    async changeBook(userId: any, token: any, oldIsbn: any, newIsbn: any) {
        const config = token
            ? {
                  headers: { Authorization: `Bearer ${token}` }
              }
            : {}
        return apiClient.put(
            // @ts-expect-error TS(2339): Property 'BASE_URL' does not exist on type '{ new ... Remove this comment to see the full error message
            `${URL.BASE_URL}${URL.ENDPOINTS.BOOKS}/${oldIsbn}`,
            {
                userId: userId,
                isbn: newIsbn
            },
            config
        )
    }
}

module.exports = new UserAPI()
