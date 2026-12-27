class ProductsPage {
  visitProducts() {
    cy.visit("/products");
  }

  searchProduct(keyword) {
    cy.get("#search_product").clear().type(keyword);
    cy.get("#submit_search").click();
  }

  openFirstProductDetails() {
    cy.get('a[href="/product_details/1"]').first().click();
  }

  selectCategory(mainCategory, subCategory) {
    cy.contains(".panel-heading a", mainCategory).click();
    cy.contains(".panel-body a", subCategory).click();
  }

  selectBrand(brandName) {
    cy.contains(".brands-name a", brandName).click();
  }
}

export default new ProductsPage();