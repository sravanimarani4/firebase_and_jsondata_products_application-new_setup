import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import "./ProductsList.css";

function ProductsList() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  // Search, filter, and sort states
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState(""); // Field to sort by
  const [sortOrder, setSortOrder] = useState(""); // asc or desc
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 20; // ✅ Show 20 items per page

  useEffect(() => {
    fetchProducts();
  }, [location.pathname]); // Refresh when navigating back from add-product

  const fetchProducts = async () => {
    setLoading(true);
    try {
      // Load from localStorage
      const localProducts = JSON.parse(
        localStorage.getItem("products") || "[]"
      );

      // Load from db.json (if JSON server is running)
      let dbProducts = [];
      try {
        const res = await fetch("http://localhost:8000/products");
        if (res.ok) {
          dbProducts = await res.json();
        }
      } catch (error) {
        // JSON server is not running - this is OK, we'll use localStorage only
        console.log(
          "Note: JSON server not running. Using localStorage products only."
        );
      }

      // Combine and remove duplicates (by ID)
      const allProducts = [...dbProducts, ...localProducts];
      const uniqueProducts = allProducts.filter(
        (product, index, self) =>
          index === self.findIndex((p) => p.id === product.id)
      );

      setProducts(uniqueProducts);
      setFiltered(uniqueProducts);
    } catch (error) {
      console.error("Error loading products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleFilterAndSearch();
    setCurrentPage(1); // reset to first page whenever filters change
  }, [
    search,
    status,
    category,
    brand,
    minPrice,
    maxPrice,
    sortBy,
    sortOrder,
    products,
  ]);

  const handleFilterAndSearch = () => {
    let result = [...products];

    // Search by product title
    if (search.trim() !== "") {
      result = result.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Filter by status
    if (status) {
      result = result.filter(
        (item) => item.status.toLowerCase() === status.toLowerCase()
      );
    }

    // Filter by category
    if (category) {
      result = result.filter(
        (item) => item.category.toLowerCase() === category.toLowerCase()
      );
    }

    // Filter by brand
    if (brand) {
      result = result.filter(
        (item) => item.brand.toLowerCase() === brand.toLowerCase()
      );
    }

    // Filter by price range
    if (minPrice !== "" && maxPrice !== "") {
      result = result.filter(
        (item) =>
          item.price >= parseFloat(minPrice) &&
          item.price <= parseFloat(maxPrice)
      );
    }

    // Sort by selected field
    if (sortBy && sortOrder) {
      result.sort((a, b) => {
        let aVal, bVal;

        switch (sortBy) {
          case "name":
            aVal = (a.title || "").toLowerCase();
            bVal = (b.title || "").toLowerCase();
            return sortOrder === "asc"
              ? aVal.localeCompare(bVal)
              : bVal.localeCompare(aVal);

          case "price":
            aVal = parseFloat(a.price) || 0;
            bVal = parseFloat(b.price) || 0;
            return sortOrder === "asc" ? aVal - bVal : bVal - aVal;

          case "rating":
            aVal = a.rating?.rate || 0;
            bVal = b.rating?.rate || 0;
            return sortOrder === "asc" ? aVal - bVal : bVal - aVal;

          case "category":
            aVal = (a.category || "").toLowerCase();
            bVal = (b.category || "").toLowerCase();
            return sortOrder === "asc"
              ? aVal.localeCompare(bVal)
              : bVal.localeCompare(aVal);

          case "brand":
            aVal = (a.brand || "").toLowerCase();
            bVal = (b.brand || "").toLowerCase();
            return sortOrder === "asc"
              ? aVal.localeCompare(bVal)
              : bVal.localeCompare(aVal);

          case "status":
            aVal = (a.status || "").toLowerCase();
            bVal = (b.status || "").toLowerCase();
            return sortOrder === "asc"
              ? aVal.localeCompare(bVal)
              : bVal.localeCompare(aVal);

          default:
            return 0;
        }
      });
    }

    setFiltered(result);
  };

  // Pagination logic
  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const currentProducts = filtered.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filtered.length / productsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Get unique categories and brands for filter dropdowns
  const uniqueCategories = [...new Set(products.map((p) => p.category))].filter(
    Boolean
  );
  const uniqueBrands = [...new Set(products.map((p) => p.brand))].filter(
    Boolean
  );

  if (loading) {
    return (
      <div className="products-container">
        <Navbar />
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="products-container">
      <Navbar />
      <div className="products-content-wrapper">
        {/* Sidebar */}
        <aside className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>
          <div className="sidebar-header">
            <h2>Filters & Sort</h2>
            <button
              className="sidebar-toggle"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? "←" : "→"}
            </button>
          </div>

          {sidebarOpen && (
            <div className="sidebar-content">
              {/* Search */}
              <div className="filter-group">
                <label>Search</label>
                <input
                  type="text"
                  className="filter-input"
                  placeholder="Product name..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              {/* Filters */}
              <div className="filter-group">
                <label>Status</label>
                <select
                  className="filter-select"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="">All Status</option>
                  <option value="Available">Available</option>
                  <option value="Out Of Stock">Out Of Stock</option>
                  <option value="Coming Soon">Coming Soon</option>
                </select>
              </div>

              <div className="filter-group">
                <label>Category</label>
                <select
                  className="filter-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">All Categories</option>
                  {uniqueCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label>Brand</label>
                <select
                  className="filter-select"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                >
                  <option value="">All Brands</option>
                  {uniqueBrands.map((br) => (
                    <option key={br} value={br}>
                      {br}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label>Price Range</label>
                <div className="price-inputs">
                  <input
                    type="number"
                    className="filter-input"
                    placeholder="Min"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                  />
                  <span>-</span>
                  <input
                    type="number"
                    className="filter-input"
                    placeholder="Max"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                  />
                </div>
              </div>

              {/* Sorting */}
              <div className="filter-group">
                <label>Sort By</label>
                <select
                  className="filter-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="">None</option>
                  <option value="name">Name</option>
                  <option value="price">Price</option>
                  <option value="rating">Rating</option>
                  <option value="category">Category</option>
                  <option value="brand">Brand</option>
                  <option value="status">Status</option>
                </select>
              </div>

              {sortBy && (
                <div className="filter-group">
                  <label>Order</label>
                  <select
                    className="filter-select"
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                  >
                    <option value="">Select Order</option>
                    <option value="asc">Ascending (A-Z, Low-High)</option>
                    <option value="desc">Descending (Z-A, High-Low)</option>
                  </select>
                </div>
              )}

              {/* Clear Filters */}
              <button
                className="clear-filters-btn"
                onClick={() => {
                  setSearch("");
                  setStatus("");
                  setCategory("");
                  setBrand("");
                  setMinPrice("");
                  setMaxPrice("");
                  setSortBy("");
                  setSortOrder("");
                }}
              >
                Clear All Filters
              </button>
            </div>
          )}
        </aside>

        {/* Main Content */}
        <div className="products-content">
          <div className="products-header">
            <h1 className="products-title">Product List</h1>
            <div className="products-count-top">
              {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
            </div>
          </div>

          {/* 🛒 Product List */}
          <div className="products-grid">
            {currentProducts.length > 0 ? (
              currentProducts.map((item) => (
                <div key={item.id} className="product-card">
                  <div className="product-image">
                    <img src={item.image} alt={item.title} />
                  </div>
                  <div className="product-info">
                    <h3 className="product-title">{item.title}</h3>
                    <p className="product-category">{item.category}</p>
                    <p className="product-brand">Brand: {item.brand}</p>
                    <p
                      className={`product-status status-${item.status
                        ?.toLowerCase()
                        .replace(/\s/g, "-")}`}
                    >
                      {item.status}
                    </p>
                    <p className="product-price">₹{item.price}</p>
                    {item.rating && (
                      <p className="product-rating">
                        ⭐ {item.rating.rate} ({item.rating.count})
                      </p>
                    )}
                    {item.sku && <p className="product-sku">SKU: {item.sku}</p>}
                  </div>
                </div>
              ))
            ) : (
              <div className="no-products">
                <p>No products found. Try adjusting your filters.</p>
              </div>
            )}
          </div>

          {/* 📄 Pagination Controls */}
          {totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="pagination-btn"
              >
                ⬅ Prev
              </button>

              {totalPages > 10 ? (
                <>
                  {currentPage > 5 && (
                    <>
                      <button
                        onClick={() => handlePageChange(1)}
                        className="pagination-btn"
                      >
                        1
                      </button>
                      <span>...</span>
                    </>
                  )}
                  {[...Array(Math.min(10, totalPages))].map((_, index) => {
                    const pageNum =
                      currentPage > 5
                        ? Math.max(1, currentPage - 5) + index
                        : index + 1;
                    if (pageNum > totalPages) return null;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        className={`pagination-btn ${
                          currentPage === pageNum ? "active" : ""
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                  {currentPage < totalPages - 5 && (
                    <>
                      <span>...</span>
                      <button
                        onClick={() => handlePageChange(totalPages)}
                        className="pagination-btn"
                      >
                        {totalPages}
                      </button>
                    </>
                  )}
                </>
              ) : (
                [...Array(totalPages)].map((_, index) => (
                  <button
                    key={index}
                    onClick={() => handlePageChange(index + 1)}
                    className={`pagination-btn ${
                      currentPage === index + 1 ? "active" : ""
                    }`}
                  >
                    {index + 1}
                  </button>
                ))
              )}

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="pagination-btn"
              >
                Next ➡
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductsList;
