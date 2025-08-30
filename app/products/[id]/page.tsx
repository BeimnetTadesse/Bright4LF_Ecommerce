import { products } from "@/components/product-grid"
import { ProductDetail } from "@/components/product-detail"
import { ProductImageGallery } from "@/components/product-image-gallery"
import { RelatedProducts } from "@/components/related-products"

interface ProductPageProps {
  params: { id: string }
}

export default function ProductPage({ params }: ProductPageProps) {
  const productId = parseInt(params.id, 10)
  const product = products.find((p) => p.id === productId)

  if (!product) {
    return <div className="container mx-auto p-8 text-center">Product not found.</div>
  }

  const productDetail = {
    ...product,
    images: [product.image],
    details: {
      Material: "Gold",
      Size: "Adjustable",
      Weight: "5g",
    },
    inStock: true,
  }

  return (
    <div className="min-h-screen bg-[#fffbf1] ">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ProductImageGallery images={productDetail.images} productName={productDetail.name} />
          <ProductDetail product={productDetail} />
        </div>
    
      </div>
    </div>
  )
}
