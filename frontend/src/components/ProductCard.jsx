import { EditIcon, Trash2Icon } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'
import { useProductStore } from '../store/useProductStore'
import { useAuthStore } from '../store/useAuthStore'

function ProductCard({ product }) {
    const { deleteProduct } = useProductStore();
    const { user } = useAuthStore();
    const isOwner = user?.id === product.seller_id;
  return (
    <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow duration-300">
        {/*Product Image*/}
        <figure className="relative pt-[56.25%]">
            <img src={product.image} alt={product.name} className="absolute top-0 left-0 w-full h-full object-cover" />
        </figure>

        <div className="card-body">
            {/*Product info*/}
            <h2 className="card-title text-lg font-semibold">{product.name}</h2>
            <p className="text-2xl font-bold text-primary">${Number(product.price).toFixed(2)}</p>
            {product.seller_username && (
                <p className="text-sm text-muted-foreground">
                    by {product.seller_username}
                </p>
            )}

            {/*Card actions*/}
            <div className="card-actions justify-end mt-4">
                {isOwner ? (
                    <>
                        <Link
                            to={`/products/${product.id}`}
                            className="btn btn-sm btn-info btn-outline"
                        >
                            <EditIcon className="size-4" />
                        </Link>

                        <button
                            className="btn btn-sm btn-error btn-outline"
                            onClick={() => deleteProduct(product.id)}
                        >
                            <Trash2Icon className="size-4" />
                        </button>
                    </>
                ) : (
                    <>
                        {/* Add to cart will go here */}
                    </>
                )}
            </div>
        </div>
    </div>
  )
}

export default ProductCard
