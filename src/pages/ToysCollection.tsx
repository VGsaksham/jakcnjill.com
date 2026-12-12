import React, { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from '@dr.pogodin/react-helmet';
import { toys, categories } from '../data/toys';
import './ToysCollection.css';
import Zoom from 'react-medium-image-zoom';
import 'react-medium-image-zoom/dist/styles.css';

const ToysCollection: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [visibleCount, setVisibleCount] = useState(30);
  const PAGE_SIZE = 30;

  const categoryFilter = searchParams.get('category') || '';

  const filteredAndSortedToys = useMemo(() => {
    const filtered = toys.filter((toy) => {
      const lower = searchTerm.toLowerCase();
      const matchesName = toy.name.toLowerCase().includes(lower);
      const matchesDescription = toy.description.toLowerCase().includes(lower);
      const matchesKeywords =
        Array.isArray(toy.keywords) && toy.keywords.some((k) => k.toLowerCase().includes(lower));
      const matchesSearch = matchesName || matchesDescription || matchesKeywords;
      const matchesCategory = !categoryFilter || toy.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'newest':
          return a.id - b.id;
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchTerm, categoryFilter, sortBy]);

  React.useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [searchTerm, categoryFilter, sortBy]);

  const handleCategoryFilter = (category: string) => {
    if (category === categoryFilter) {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const clearFilters = () => {
    setSearchParams({});
    setSearchTerm('');
    setSortBy('name');
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="toys-collection">
      <Helmet>
        <title>Toy Catalogue | Jakc &amp; Jill Toys, Ludhiana</title>
        <meta
          name="description"
          content="Browse our toy catalogue at Jakc & Jill Toys in Ludhiana. Search and filter cars, bikes, baby products and more."
        />
        <link rel="canonical" href="https://jakcnjill.com/toys" />
      </Helmet>

      <div className="container">
        <div className="page-header">
          <h1>The toy catalogue</h1>
          <p>
            Search by name, filter by shelf category, or tap any photo for a closer look.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="collection-controls">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search toys..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
              aria-label="Search toys"
            />
            <span className="search-icon" aria-hidden="true">
              🔍
            </span>
          </div>

          <div className="filter-section">
            <h3>Categories</h3>
            <div className="category-filters">
              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  className={`filter-btn ${categoryFilter === category.id ? 'active' : ''}`}
                  onClick={() => handleCategoryFilter(category.id)}
                >
                  <span className="filter-icon">{category.icon}</span>
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          <div className="sort-section">
            <label htmlFor="sort-select">Sort by:</label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="name">Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest</option>
            </select>
          </div>

          {(categoryFilter || searchTerm) && (
            <button type="button" onClick={clearFilters} className="clear-filters-btn">
              Clear All Filters
            </button>
          )}
        </div>

        {/* Results Info */}
        <div className="results-info">
          <p>
            Showing {Math.min(visibleCount, filteredAndSortedToys.length)} of {filteredAndSortedToys.length} items
            {categoryFilter && (
              <span> in &ldquo;{categories.find((c) => c.id === categoryFilter)?.name}&rdquo;</span>
            )}
            {searchTerm && <span> matching &ldquo;{searchTerm}&rdquo;</span>}
          </p>
        </div>

        {/* Toys Grid */}
        {filteredAndSortedToys.length > 0 ? (
          <div className="products-grid">
            {filteredAndSortedToys.slice(0, visibleCount).map((toy) => (
              <article key={toy.id} className={`product-card ${!toy.inStock ? 'out-of-stock' : ''}`}>
                <div className="card-image-container">
                  <Zoom>
                    <img src={toy.image} alt={toy.name} className="card-image" loading="lazy" />
                  </Zoom>
                  <div className="card-badge">{toy.age}</div>
                  {!toy.inStock && <div className="out-of-stock-badge">Out of Stock</div>}
                </div>

                <div className="card-body">
                  <h2 className="card-title">{toy.name}</h2>
                  {toy.showPrice !== false && (
                    <div className="card-price">
                      <span>₹{toy.price.toLocaleString()}</span>
                    </div>
                  )}
                  <Link to={`/toy/${toy.id}`} className="m-btn-2">
                    <span className="m-btn-2__label">
                      <span className="m-btn-2__text">View toy</span>
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="no-results">
            <div className="no-results-icon">🧸</div>
            <h3>No toys found</h3>
            <p>Try adjusting your search terms or filters.</p>
            <button type="button" onClick={clearFilters} className="m-btn-2">
              <span className="m-btn-2__label">
                <span className="m-btn-2__text">Clear filters</span>
              </span>
            </button>
          </div>
        )}

        {/* Load More */}
        {visibleCount < filteredAndSortedToys.length && (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2.5rem' }}>
            <button
              type="button"
              className="m-btn"
              onClick={() =>
                setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, filteredAndSortedToys.length))
              }
            >
              <span className="m-btn__label">
                <span className="m-btn__text">Load more toys</span>
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ToysCollection;
