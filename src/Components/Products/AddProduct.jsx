import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../Navbar/Navbar";
import "./AddProduct.css";

function AddProduct() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    inStock: false,
    category: "",
    brandName: "",
    productStatus: "",
    quantity: "",
    color: "",
    sku: "",
    image: "",
  });

  const [errors, setErrors] = useState({});
  const [existingProducts, setExistingProducts] = useState([]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const localProducts = JSON.parse(
          localStorage.getItem("products") || "[]"
        );
        let dbProducts = [];
        try {
          const response = await fetch("http://localhost:8000/products");
          if (response.ok) dbProducts = await response.json();
        } catch (error) {
          console.log("Could not fetch from db.json:", error);
        }
        setExistingProducts([...dbProducts, ...localProducts]);
      } catch (error) {
        console.error("Error loading products:", error);
      }
    };
    loadProducts();
  }, []);

  const sanitizeInput = (input) => {
    if (typeof input !== "string") return input;
    return input
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#x27;")
      .replace(/\//g, "&#x2F;");
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (!/^[a-zA-Z0-9\s]+$/.test(formData.name)) {
      newErrors.name = "Name should contain only alphabets and numbers";
    }

    if (!formData.price) {
      newErrors.price = "Price is required";
    } else if (parseFloat(formData.price) <= 0) {
      newErrors.price = "Price must be a positive number";
    }

    if (!formData.quantity) {
      newErrors.quantity = "Quantity is required";
    } else if (
      !Number.isInteger(parseFloat(formData.quantity)) ||
      parseFloat(formData.quantity) <= 0
    ) {
      newErrors.quantity = "Quantity must be a positive integer";
    }

    if (!formData.sku.trim()) {
      newErrors.sku = "SKU is required";
    } else {
      const skuExists = existingProducts.some(
        (product) =>
          product.sku &&
          product.sku.toLowerCase() === formData.sku.toLowerCase()
      );
      if (skuExists) {
        newErrors.sku = "SKU must be unique";
      }
    }

    if (!formData.category) {
      newErrors.category = "Category is required";
    }

    if (!formData.brandName.trim()) {
      newErrors.brandName = "Brand Name is required";
    }

    if (!formData.productStatus) {
      newErrors.productStatus = "Product Status is required";
    }

    if (!formData.color.trim()) {
      newErrors.color = "Color is required";
    }

    // ✅ Image is optional – no validation error
    return Object.keys(newErrors).length === 0
      ? true
      : (setErrors(newErrors), false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fix the errors in the form", {
        position: "top-center",
      });
      return;
    }

    const sanitizedData = {
      ...formData,
      name: sanitizeInput(formData.name),
      brandName: sanitizeInput(formData.brandName),
      color: sanitizeInput(formData.color),
      sku: sanitizeInput(formData.sku),
      price: parseFloat(formData.price),
      quantity: parseInt(formData.quantity),
    };

    const newProduct = {
      id: Date.now(),
      title: sanitizedData.name,
      price: sanitizedData.price,
      inStock: sanitizedData.inStock,
      status: sanitizedData.productStatus,
      brand: sanitizedData.brandName,
      category: sanitizedData.category,
      quantity: sanitizedData.quantity,
      color: sanitizedData.color,
      sku: sanitizedData.sku,
      rating: { rate: 0, count: 0 },
      description: `${sanitizedData.name} - ${sanitizedData.category}`,
      image:
        sanitizedData.image?.trim() ||
        "https://via.placeholder.com/300?text=No+Image",
    };

    const localProducts = JSON.parse(localStorage.getItem("products") || "[]");
    const updatedProducts = [...localProducts, newProduct];
    localStorage.setItem("products", JSON.stringify(updatedProducts));

    toast.success("Product added successfully!", { position: "top-center" });
    navigate("/products");
  };

  const categories = [
    "Electronics",
    "Clothing",
    "Jewellery",
    "Furniture",
    "Books",
    "Sports",
  ];
  const productStatuses = ["Available", "Out Of Stock", "Coming Soon"];

  return (
    <div className="add-product-container">
      <Navbar />
      <div className="add-product-box">
        <h2>Add New Product</h2>
        <form onSubmit={handleSubmit}>
          {/* Name & Price */}
          <div className="form-row">
            <div className="form-group">
              <label>
                Name <span className="required">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? "error" : ""}
                placeholder="Enter product name"
              />
              {errors.name && (
                <span className="error-message">{errors.name}</span>
              )}
            </div>

            <div className="form-group">
              <label>
                Price <span className="required">*</span>
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className={errors.price ? "error" : ""}
                placeholder="Enter price"
                step="0.01"
                min="0"
              />
              {errors.price && (
                <span className="error-message">{errors.price}</span>
              )}
            </div>
          </div>

          {/* SKU & Quantity */}
          <div className="form-row">
            <div className="form-group">
              <label>
                SKU <span className="required">*</span>
              </label>
              <input
                type="text"
                name="sku"
                value={formData.sku}
                onChange={handleChange}
                className={errors.sku ? "error" : ""}
                placeholder="Enter unique SKU"
              />
              {errors.sku && (
                <span className="error-message">{errors.sku}</span>
              )}
            </div>

            <div className="form-group">
              <label>
                Quantity <span className="required">*</span>
              </label>
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                className={errors.quantity ? "error" : ""}
                placeholder="Enter quantity"
                min="1"
              />
              {errors.quantity && (
                <span className="error-message">{errors.quantity}</span>
              )}
            </div>
          </div>

          {/* Category & Brand */}
          <div className="form-row">
            <div className="form-group">
              <label>
                Category <span className="required">*</span>
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={errors.category ? "error" : ""}
              >
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {errors.category && (
                <span className="error-message">{errors.category}</span>
              )}
            </div>

            <div className="form-group">
              <label>
                Brand Name <span className="required">*</span>
              </label>
              <input
                type="text"
                name="brandName"
                value={formData.brandName}
                onChange={handleChange}
                className={errors.brandName ? "error" : ""}
                placeholder="Enter brand name"
              />
              {errors.brandName && (
                <span className="error-message">{errors.brandName}</span>
              )}
            </div>
          </div>

          {/* Product Status & Color */}
          <div className="form-row">
            <div className="form-group">
              <label>
                Product Status <span className="required">*</span>
              </label>
              <select
                name="productStatus"
                value={formData.productStatus}
                onChange={handleChange}
                className={errors.productStatus ? "error" : ""}
              >
                <option value="">Select Status</option>
                {productStatuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
              {errors.productStatus && (
                <span className="error-message">{errors.productStatus}</span>
              )}
            </div>

            <div className="form-group">
              <label>
                Color <span className="required">*</span>
              </label>
              <input
                type="text"
                name="color"
                value={formData.color}
                onChange={handleChange}
                className={errors.color ? "error" : ""}
                placeholder="Enter color"
              />
              {errors.color && (
                <span className="error-message">{errors.color}</span>
              )}
            </div>
          </div>

          {/* ✅ Image URL field (optional, no preview) */}
          <div className="form-group">
            <label>Image URL (Optional)</label>
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="Paste image URL (optional)"
            />
          </div>

          {/* Stock checkbox */}
          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="inStock"
                checked={formData.inStock}
                onChange={handleChange}
              />
              <span>In Stock</span>
            </label>
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={() => navigate("/products")}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Add Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddProduct;
