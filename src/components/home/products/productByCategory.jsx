import { useCallback, useEffect, useRef, useState } from "react";
import ShoppingCard from "./shoppingCard";
import "../../../styles/home/product.css";
import LoadingProducts from "../../loading/loadingProducts";
import Reveal from "../../reveal.jsx";

const categoryTitles = {
  handsfree: "دسته‌بندی هندزفری",
  laptop: "دسته‌بندی لپ‌تاپ",
  headset: "دسته‌بندی هدست",
  airpod: "دسته‌بندی ایرپاد",
  mobile: "دسته‌بندی موبایل",
};

function CategorySection({ category, products }) {
  const carouselRef = useRef(null);
  const itemRefs = useRef([]);

  const [itemsPerPage, setItemsPerPage] = useState(1);
  const [pageCount, setPageCount] = useState(1);
  const [activePage, setActivePage] = useState(0);

  const updatePageCount = useCallback(() => {
    const perPage =
      window.innerWidth >= 1200
        ? 4
        : window.innerWidth >= 1024
          ? 3
          : window.innerWidth >= 768
            ? 2
            : 1;

    const pages = Math.max(1, Math.ceil(products.length / perPage));

    setItemsPerPage(perPage);
    setPageCount(pages);
    setActivePage((previousPage) => Math.min(previousPage, pages - 1));
  }, [products.length]);

  useEffect(() => {
    updatePageCount();
    window.addEventListener("resize", updatePageCount);

    return () => {
      window.removeEventListener("resize", updatePageCount);
    };
  }, [updatePageCount]);

  function handleScroll() {
    const carousel = carouselRef.current;
    if (!carousel || pageCount <= 1) return;

    const maxScroll = carousel.scrollWidth - carousel.clientWidth;
    if (maxScroll <= 0) return;

    const progress = Math.min(1, Math.abs(carousel.scrollLeft) / maxScroll);

    setActivePage(Math.round(progress * (pageCount - 1)));
  }

  function goToPage(page) {
    const targetPage = Math.max(0, Math.min(page, pageCount - 1));
    const targetIndex = Math.min(
      targetPage * itemsPerPage,
      products.length - 1,
    );

    itemRefs.current[targetIndex]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "start",
    });

    setActivePage(targetPage);
  }

  return (
    <section className="dragble-list">
      <h3 className="title" id={category}>
        {categoryTitles[category] || category}
      </h3>

      <div
        className="product-carousel"
        ref={carouselRef}
        onScroll={handleScroll}
        tabIndex={0}
        aria-label={categoryTitles[category] || category}
      >
        {products.map((product, index) => (
          <div
            className="product-carousel-item"
            key={product._id}
            ref={(element) => {
              itemRefs.current[index] = element;
            }}
          >
            <ShoppingCard product={product} />
          </div>
        ))}
      </div>

      {pageCount > 1 && (
        <>
          <button
            type="button"
            className="carousel-button carousel-button-prev"
            onClick={() => goToPage(activePage - 1)}
            disabled={activePage === 0}
            aria-label="محصولات قبلی"
          >
            ›
          </button>

          <button
            type="button"
            className="carousel-button carousel-button-next"
            onClick={() => goToPage(activePage + 1)}
            disabled={activePage === pageCount - 1}
            aria-label="محصولات بعدی"
          >
            ‹
          </button>

          <div className="carousel-dots" aria-label="صفحه‌های محصولات">
            {Array.from({ length: pageCount }, (_, page) => (
              <button
                key={page}
                type="button"
                className={
                  page === activePage ? "carousel-dot active" : "carousel-dot"
                }
                onClick={() => goToPage(page)}
                aria-label={`رفتن به صفحه ${page + 1}`}
                aria-current={page === activePage || undefined}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

function ProductByCategory({ categories = {}, isLoading }) {
  const categoryEntries = Object.entries(categories).filter(
    ([, products]) => Array.isArray(products) && products.length > 0,
  );

  if (isLoading) {
    return <LoadingProducts count={4} />;
  }
  return (
    <>
      {categoryEntries.map(([category, products]) => (
        <Reveal key={category}>
          <CategorySection category={category} products={products} />
        </Reveal>
      ))}
    </>
  );
}

export default ProductByCategory;
