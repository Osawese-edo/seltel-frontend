import { api } from './api'

export const productsService = {
  async getProducts(skip = 0, limit = 100) {
    return api.get(`/api/v1/products/?skip=${skip}&limit=${limit}`)
  },

  async getProduct(id) {
    return api.get(`/api/v1/products/${id}`)
  },
}
