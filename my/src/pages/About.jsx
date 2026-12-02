import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const About = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const fetchProducts = useCallback(async (signal) => {
    setLoading(true);
    setError(false);

    try {
      const response = await axios.get(
        "https://my-backend-l1tz.onrender.com/products",
        { signal }
      );
      setProducts(response.data.products || []);
    } catch (err) {
      if (!axios.isCancel(err)) {
        console.error(err?.response?.data?.message || err.message);
        setError(true);
      }
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchProducts(controller.signal);
    return () => controller.abort();
  }, [fetchProducts]);

  if (loading) {
    return (
      <div className="about-state">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <h4 className="mt-3 mb-0">Loading products...</h4>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="about-state">
        <div className="about-message text-center">
          <h1 className="h3 mb-2">Products couldn’t be loaded</h1>
          <p className="text-muted mb-4">
            Please check your connection and try again.
          </p>
          <button className="btn btn-primary px-4" onClick={() => fetchProducts()}>
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="about-page">
      <style>{`
        .about-page {
          min-height: 100vh;
          padding: clamp(2rem, 5vw, 4.5rem) 0;
          background: linear-gradient(180deg, #f3f7ff 0%, #fff 420px);
        }
        .about-heading { max-width: 700px; margin: 0 auto 2.5rem; text-align: center; }
        .about-eyebrow {
          display: inline-block; margin-bottom: .75rem; color: #3563d9;
          font-size: .75rem; font-weight: 700; letter-spacing: .14em; text-transform: uppercase;
        }
        .about-heading h1 { color: #17233c; font-size: clamp(2rem, 5vw, 3rem); font-weight: 750; letter-spacing: -.04em; }
        .about-heading p { color: #68758a; font-size: 1.05rem; }
        .about-card {
          overflow: hidden; border: 1px solid #e8edf5; border-radius: 1rem;
          background: #fff; transition: transform .2s ease, box-shadow .2s ease;
        }
        .about-card:hover { transform: translateY(-5px); box-shadow: 0 1rem 2.5rem rgba(27, 48, 86, .12) !important; }
        .about-card-image {
          display: block;
          width: 100%;
          height: auto;
          aspect-ratio: 4 / 3;
          padding: 1.25rem;
          background: linear-gradient(145deg, #f8faff, #f1f5fb);
          object-fit: contain;
          object-position: center;
        }
        .about-card .card-body { padding: 1.25rem; }
        .about-card .card-title { color: #17233c; font-weight: 700; }
        .about-description { display: -webkit-box; overflow: hidden; min-height: 3rem; color: #68758a; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
        .about-category { color: #3563d9; font-size: .8rem; font-weight: 600; }
        .about-price { color: #17233c; font-size: 1.15rem; font-weight: 750; }
        .about-state { min-height: 70vh; display: grid; place-items: center; padding: 2rem; color: #17233c; }
        .about-message { max-width: 450px; padding: 2.5rem; border: 1px solid #e8edf5; border-radius: 1rem; background: #fff; box-shadow: 0 1rem 2.5rem rgba(27, 48, 86, .08); }
        .about-state .spinner-border { width: 3rem; height: 3rem; }
        @media (prefers-reduced-motion: reduce) { .about-card { transition: none; } }
      `}</style>

      <div className="container">
        <header className="about-heading">
          <span className="about-eyebrow">A little about our collection</span>
          <h1 className="mb-3">Thoughtful finds, all in one place.</h1>
          <p className="mb-0">Browse our latest products and find something you’ll love.</p>
        </header>

        {products.length === 0 ? (
          <p className="text-center text-muted mb-0">No products to show right now.</p>
        ) : (
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {products.map((product) => (
              <div className="col" key={product._id}>
                <article className="card about-card h-100 shadow-sm">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="card-img-top about-card-image"
                    loading="lazy"
                  />
                  <div className="card-body d-flex flex-column">
                    <span className="about-category text-uppercase mb-2">
                      {product.category}
                    </span>
                    <h2 className="card-title h5">{product.title}</h2>
                    <p className="about-description mb-3">{product.description}</p>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <span className="about-price">₹{product.price}</span>
                      <span className="small text-muted">Stock: {product.stock}</span>
                    </div>
                    <button
                      className="btn btn-primary mt-auto"
                      onClick={() => navigate("/shop")}
                    >
                      View details
                    </button>
                  </div>
                </article>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default About;