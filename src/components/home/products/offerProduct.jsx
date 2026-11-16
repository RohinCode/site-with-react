import ShoppingCard from "./shoppingCard";
import LoadingProducts from "../../loading/loadingProducts";
function OfferProduct({suggestProduct, isLoading}) {
  console.log(suggestProduct);

  return (
    <>
      {isLoading ? (
        <LoadingProducts count={4} />
      ) : (
        <>
          <div id="subTitle">اجناس پیشنهادی</div>
          <section className="offer-product-section">
            <div className="row">
              {suggestProduct.map((product) => {
                return (
                  <div
                    className="col-lg-3 col-md-4 col-sm-6 col-xs-12"
                    key={product._id}
                  >
                    <ShoppingCard
                      api="/api/product/OfferProducts"
                      product={product}
                    />
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}
    </>
  );
}

export default OfferProduct;
