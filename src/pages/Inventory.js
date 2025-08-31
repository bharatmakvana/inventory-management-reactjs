// src/pages/Inventory.js
import React, { useState, useEffect } from 'react';
import InventoryList from '../components/InventoryList';
import { Container, Form, FormControl, Row, Col, Button, InputGroup } from 'react-bootstrap';

const Inventory = ({ items, onDelete, isAdmin }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All'); // For future category filtering
  const [itemsToShow, setItemsToShow] = useState(12); // Initial items to show
  const [loading, setLoading] = useState(false); // Loading state for "Load More" button
  const [isFilteringLoading, setIsFilteringLoading] = useState(false); // New loading state for filters
  const [minQuantity, setMinQuantity] = useState(0);
  const [maxQuantity, setMaxQuantity] = useState(100); // Assuming a reasonable max quantity
  const [itemFilter, setItemFilter] = useState('All Items'); // 'All Items' or 'New Arrivals'
  const [selectedBrands, setSelectedBrands] = useState([]); // Changed to array for checkboxes
  const [selectedConnectivities, setSelectedConnectivities] = useState([]); // Changed to array for checkboxes
  const [selectedMinRating, setSelectedMinRating] = useState(0); // New state for min rating filter
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(5000); // Assuming a reasonable max price
  const [selectedCategories, setSelectedCategories] = useState([]);

  // Get unique brands, connectivity options, and categories from items
  const uniqueBrands = [...new Set(items.map(item => item.brand).filter(Boolean))];
  const uniqueConnectivities = [...new Set(items.map(item => item.connectivity).filter(Boolean))];
  const uniqueCategories = [...new Set(items.map(item => item.category).filter(Boolean))];
  
  useEffect(() => {
    if (!loading) {
      window.scrollBy({
        top: 100, // Adjusted for a smaller scroll
        behavior: 'smooth'
      });
    }
  }, [itemsToShow, loading]);

  const applyFiltersAndResetPagination = (callback) => {
    setIsFilteringLoading(true);
    setTimeout(() => {
      callback();
      setItemsToShow(12);
      setIsFilteringLoading(false);
    }, 300); // Simulate a short delay for filtering
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    applyFiltersAndResetPagination(() => {}); // Callback empty as searchTerm is set directly
  };

  const handleFilterChange = (e) => {
    setFilterCategory(e.target.value);
    applyFiltersAndResetPagination(() => {});
  };

  const handleMinQuantityChange = (e) => {
    setMinQuantity(parseInt(e.target.value) || 0);
    applyFiltersAndResetPagination(() => {});
  };

  const handleMaxQuantityChange = (e) => {
    setMaxQuantity(parseInt(e.target.value) || 0);
    applyFiltersAndResetPagination(() => {});
  };

  const handleItemFilterChange = (e) => {
    setItemFilter(e.target.value);
    applyFiltersAndResetPagination(() => {});
  };

  const handleBrandChange = (e) => {
    const { value, checked } = e.target;
    applyFiltersAndResetPagination(() => {
      setSelectedBrands(prev =>
        checked ? [...prev, value] : prev.filter(brand => brand !== value)
      );
    });
  };

  const handleConnectivityChange = (e) => {
    const { value, checked } = e.target;
    applyFiltersAndResetPagination(() => {
      setSelectedConnectivities(prev =>
        checked ? [...prev, value] : prev.filter(conn => conn !== value)
      );
    });
  };

  const handleRatingFilterChange = (e) => {
    setSelectedMinRating(parseInt(e.target.value) || 0);
    setItemsToShow(12);
  };

  const handlePriceChange = (e) => {
    const { name, value } = e.target;
    applyFiltersAndResetPagination(() => {
      if (name === 'minPrice') setMinPrice(parseFloat(value) || 0);
      if (name === 'maxPrice') setMaxPrice(parseFloat(value) || 0);
    });
  };

  const handleCategoryChange = (e) => {
    const { value, checked } = e.target;
    applyFiltersAndResetPagination(() => {
      setSelectedCategories(prev =>
        checked ? [...prev, value] : prev.filter(category => category !== value)
      );
    });
  };

  const handleLoadMore = () => {
    setLoading(true); // Show loader
    setTimeout(() => {
      setItemsToShow(prev => prev + 8); // Load next 12 items
      setLoading(false); // Hide loader
    }, 500); // Simulate network delay
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesQuantity = item.quantity >= minQuantity && item.quantity <= maxQuantity;
    const matchesNewArrival = itemFilter === 'All Items' || (itemFilter === 'New Arrivals' && item.isNewArrival);
    const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(item.brand);
    const matchesConnectivity = selectedConnectivities.length === 0 || selectedConnectivities.includes(item.connectivity);
    const matchesRating = item.rating >= selectedMinRating;
    const matchesPrice = item.price >= minPrice && item.price <= maxPrice;
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(item.category);

    return matchesSearch && matchesQuantity && matchesNewArrival && matchesBrand && matchesConnectivity && matchesRating && matchesPrice && matchesCategory;
  });

  const displayedItems = filteredItems.slice(0, itemsToShow);

  return (
    <Container fluid>
      <h2>Inventory</h2>
      <Row>
        <Col md={3} className="mb-3">
          {/* Filters Column */}
          <Form.Group controlId="searchForm" className="mb-3">
            <Form.Label>Search</Form.Label>
            <FormControl
              type="text"
              placeholder="Search by item name..."
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </Form.Group>

          <Form.Group controlId="quantityRange" className="mb-3">
            <Form.Label>Quantity Range: {minQuantity} - {maxQuantity}</Form.Label>
            <InputGroup>
              <FormControl
                type="range"
                min="0"
                max="100"
                value={minQuantity}
                onChange={handleMinQuantityChange}
                className="form-range"
              />
              <FormControl
                type="range"
                min="0"
                max="100"
                value={maxQuantity}
                onChange={handleMaxQuantityChange}
                className="form-range"
              />
            </InputGroup>
          </Form.Group>

          <Form.Group controlId="priceRange" className="mb-3">
            <Form.Label>Price Range: ${minPrice} - ${maxPrice}</Form.Label>
            <InputGroup>
              <FormControl
                type="number"
                name="minPrice"
                placeholder="Min Price"
                value={minPrice}
                onChange={handlePriceChange}
              />
              <FormControl
                type="number"
                name="maxPrice"
                placeholder="Max Price"
                value={maxPrice}
                onChange={handlePriceChange}
              />
            </InputGroup>
          </Form.Group>

          <Form.Group controlId="itemFilter" className="mb-3">
            <Form.Label>Item Type:</Form.Label>
            <div>
              <Form.Check
                type="radio"
                label="All Items"
                name="itemFilterGroup"
                value="All Items"
                checked={itemFilter === 'All Items'}
                onChange={handleItemFilterChange}
              />
              <Form.Check
                type="radio"
                label="New Arrivals"
                name="itemFilterGroup"
                value="New Arrivals"
                checked={itemFilter === 'New Arrivals'}
                onChange={handleItemFilterChange}
              />
            </div>
          </Form.Group>

          <Form.Group controlId="categoryFilter" className="mb-3">
            <Form.Label>Categories:</Form.Label>
            {uniqueCategories.map(category => (
              <Form.Check
                key={category}
                type="checkbox"
                label={category}
                value={category}
                checked={selectedCategories.includes(category)}
                onChange={handleCategoryChange}
              />
            ))}
          </Form.Group>

          <Form.Group controlId="brandFilter" className="mb-3">
            <Form.Label>Brands:</Form.Label>
            {uniqueBrands.map(brand => (
              <Form.Check
                key={brand}
                type="checkbox"
                label={brand}
                value={brand}
                checked={selectedBrands.includes(brand)}
                onChange={handleBrandChange}
              />
            ))}
          </Form.Group>

          <Form.Group controlId="connectivityFilter" className="mb-3">
            <Form.Label>Connectivity:</Form.Label>
            {uniqueConnectivities.map(conn => (
              <Form.Check
                key={conn}
                type="checkbox"
                label={conn}
                value={conn}
                checked={selectedConnectivities.includes(conn)}
                onChange={handleConnectivityChange}
              />
            ))}
          </Form.Group>

          <Form.Group controlId="ratingFilter" className="mb-3">
            <Form.Label>Minimum Rating:</Form.Label>
            {[0, 1, 2, 3, 4, 5].map(ratingOption => (
              <Form.Check
                key={ratingOption}
                type="radio"
                label={ratingOption === 0 ? 'Any' : `${ratingOption} Star${ratingOption > 1 ? 's' : ''} & Up`}
                name="ratingFilterGroup"
                value={ratingOption}
                checked={selectedMinRating === ratingOption}
                onChange={handleRatingFilterChange}
              />
            ))}
          </Form.Group>

        </Col>

        <Col md={9} className="position-relative">
          {/* Items Column */}
          {isFilteringLoading && (
            <div className="position-absolute w-100 h-100 d-flex justify-content-center align-items-center"
                 style={{ backgroundColor: 'rgba(255, 255, 255, 0.7)', zIndex: 10 }}>
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          )}
          {displayedItems.length > 0 ? (
            <InventoryList items={displayedItems} onDelete={onDelete} isAdmin={isAdmin} />
          ) : (
            <h3 className="text-center mt-5">No Any Items are matched with the filters. Try again!</h3>
          )}
          
          {itemsToShow < filteredItems.length && displayedItems.length > 0 && (
            <div className="text-center mt-5 mb-5">
              <Button onClick={handleLoadMore} disabled={loading}>
                {loading ? 'Loading...' : 'Load More'}
              </Button>
            </div>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default Inventory;
