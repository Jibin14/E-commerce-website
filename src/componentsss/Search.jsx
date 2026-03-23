import { useState, useEffect, useRef } from "react";
import { FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux"; // ✅ import
import "./Search.css";

const Search = ({ onClose }) => {  // ✅ no products prop needed
    const products = useSelector((state) => state.productState.products); // ✅ from Redux
    const [query, setQuery] = useState("");
    const [showDropdown, setShowDropdown] = useState(false);
    const containerRef = useRef(null);
    const navigate = useNavigate();

    const suggestions = products?.map((item) => ({
        id: item.id,
        title: item.title,
        type: item.category,
        img: item.thumbnail,
        brand: item.brand,
        price: item.price,
        rating: item.rating,
        stock: item.availabilityStatus,
    })) ?? [];

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                onClose();
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [onClose]);

    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", handleEsc);
        return () => document.removeEventListener("keydown", handleEsc);
    }, [onClose]);

    const filtered = suggestions.filter((s) =>
        s.title.toLowerCase().includes(query.toLowerCase())
    );

    const handleClear = () => {
        setQuery("");
        setShowDropdown(false);
    };

    const handleSelect = (item) => {
        setQuery(item.title);
        setShowDropdown(false);
        onClose();
        navigate(`/details/${item.id}`);
    };

    return (
        <div className="search-page">
            <div className="search-overlay">
                <div className="search-bar-container" ref={containerRef}>
                    <div className="search-bar">
                        <FaSearch className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={query}
                            autoFocus
                            onChange={(e) => {
                                setQuery(e.target.value);
                                setShowDropdown(true);
                            }}
                            onFocus={() => setShowDropdown(true)}
                        />
                        {query && (
                            <span className="search-clear" onClick={handleClear}>Clear</span>
                        )}
                    </div>

                    {showDropdown && query && filtered.length > 0 && (
                        <div className="search-dropdown">
                            {filtered.map((item) => (
                                <div key={item.id} className="search-suggestion" onClick={() => handleSelect(item)}>
                                    <img src={item.img} alt={item.title} className="suggestion-img" />
                                    <div className="suggestion-info">
                                        <span className="suggestion-title">{item.title}</span>
                                        <span className="suggestion-type">{item.brand} · {item.type}</span>
                                        <span className="suggestion-meta">
                                            ⭐ {item.rating} &nbsp;|&nbsp;
                                            <span style={{ color: item.stock === "In Stock" ? "#4caf50" : "#f44336" }}>
                                                {item.stock}
                                            </span>
                                        </span>
                                    </div>
                                    <span className="suggestion-price">₹{item.price}</span>
                                </div>
                            ))}
                        </div>
                    )}

                    {showDropdown && query && filtered.length === 0 && (
                        <div className="search-no-results">
                            <p>No results found for "<span>{query}</span>"</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Search;