import { useParams } from 'react-router-dom';
import './ProductDetails.css';
import { useSelector, useDispatch } from 'react-redux';
import { addCartItems } from '../redux/productSlice';
import { useMemo } from 'react';
import { toast } from 'react-toastify';

const ProductDetails = () => {
    const products = useSelector((state) => state.productState.products);
    const dispatch = useDispatch();
    const { id } = useParams();

    const Pro = useMemo(() => {
        return products.find((pro) => pro.id === Number(id));
    }, [products, id]);

    const handleAddToCart = () => {
        dispatch(addCartItems(Pro));
        toast.success("Added to cart!");
    };

    return (
        <div className="pd-page">
            <div className="pd-card">

                {/* Left - Image */}
                <div className="pd-left">
                    <img
                        className="pd-img"
                        src={Pro?.images?.[0] ?? 'https://media.istockphoto.com/id/1398189751/vector/unavailable-grunge-rubber-stamp.jpg'}
                        alt={Pro?.title}
                    />
                    {/* Thumbnail strip */}
                    {Pro?.images?.length > 1 && (
                        <div className="pd-thumbs">
                            {Pro.images.slice(0, 4).map((img, i) => (
                                <img key={i} src={img} className="pd-thumb" alt="" />
                            ))}
                        </div>
                    )}
                </div>

                {/* Right - Info */}
                <div className="pd-right">
                    <p className="pd-category">{Pro?.category}</p>
                    <h1 className="pd-title">{Pro?.title ?? 'Product Unavailable'}</h1>
                    <p className="pd-brand">by <span>{Pro?.brand ?? 'Unknown'}</span></p>

                    {/* Rating */}
                    <div className="pd-rating">
                        {[1,2,3,4,5].map(s => (
                            <span key={s} className={s <= Math.round(Pro?.rating) ? 'star on' : 'star'}>★</span>
                        ))}
                        <span className="pd-rating-num">{Pro?.rating} / 5</span>
                    </div>

                    {/* Price */}
                    <div className="pd-price-row">
                        <span className="pd-price">₹{Pro?.price}</span>
                        {Pro?.discountPercentage && (
                            <span className="pd-discount">{Pro.discountPercentage}% OFF</span>
                        )}
                    </div>

                    <p className="pd-desc">{Pro?.description ?? 'No description available.'}</p>

                    {/* Meta info */}
                    <div className="pd-meta">
                        <div className="pd-meta-item">
                            <span className="pd-meta-label">Stock</span>
                            <span className={`pd-meta-val ${Pro?.stock > 0 ? 'green' : 'red'}`}>
                                {Pro?.stock > 0 ? `${Pro.stock} left` : 'Out of Stock'}
                            </span>
                        </div>
                        <div className="pd-meta-item">
                            <span className="pd-meta-label">Brand</span>
                            <span className="pd-meta-val">{Pro?.brand ?? 'N/A'}</span>
                        </div>
                        <div className="pd-meta-item">
                            <span className="pd-meta-label">Shipping</span>
                            <span className="pd-meta-val">{Pro?.shippingInformation ?? 'N/A'}</span>
                        </div>
                        <div className="pd-meta-item">
                            <span className="pd-meta-label">Warranty</span>
                            <span className="pd-meta-val">{Pro?.warrantyInformation ?? 'N/A'}</span>
                        </div>
                        <div className="pd-meta-item">
                            <span className="pd-meta-label">Return</span>
                            <span className="pd-meta-val">{Pro?.returnPolicy ?? 'N/A'}</span>
                        </div>
                        <div className="pd-meta-item">
                            <span className="pd-meta-label">Min Order</span>
                            <span className="pd-meta-val">{Pro?.minimumOrderQuantity ?? 1} units</span>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="pd-actions">
                        <button className="pd-btn-cart" onClick={handleAddToCart}>
                            Add to Cart
                        </button>
                    </div>

                    {/* Tags */}
                    {Pro?.tags && (
                        <div className="pd-tags">
                            {Pro.tags.map((tag, i) => (
                                <span key={i} className="pd-tag">#{tag}</span>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;