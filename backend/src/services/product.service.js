import ProductRepository from "../repositories/product.repository.js";

class ProductService {
  static async getAllProducts() {
    return ProductRepository.getAllProducts();
  }

  static async getProductById(id) {
    return ProductRepository.getProductById(id);
  }
}

export default ProductService;
