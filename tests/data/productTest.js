import { Product } from "../../data/products.js";

describe('test suite: Product', () => {
    it('has correct properties and methods', () => {
        const product = new Product (
            {
                id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
                image: "images/products/intermediate-composite-basketball.jpg",
                name: "Intermediate Size Basketball",
                rating: {
                stars: 4,
                count: 127
                },
                priceCents: 2095,
                keywords: [
                "sports",
                "basketballs"
                ]
             }
        )

        expect(product.name).toEqual('Intermediate Size Basketball');
        expect(product.getPrice()).toEqual('$20.95');
    })    
});