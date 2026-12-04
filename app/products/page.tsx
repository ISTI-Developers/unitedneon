import { ProductsCta } from "@/components/products/products-cta"
import { ProductsHero } from "@/components/products/products-hero"
import { ProductsList } from "@/components/products/products-list"

export default function Products() {
  return (
    <main>
      <ProductsHero />
      <ProductsList />
      <ProductsCta />
    </main>
  )
}
