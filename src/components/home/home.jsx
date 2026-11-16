import "../../styles/home/flexboxgrid.css";
import "../../styles/home/product.css";
import "../../styles/home/headerAndFooter.css";
import Header from "./header/header.jsx";
import Footer from "./footer/footer.jsx";
import Search from "./search.jsx";
import OfferProduct from "./products/offerProduct.jsx";
import Category from "./category.jsx";
import ProductByCategory from "./products/productByCategory.jsx";
import { useEffect, useState } from "react";
import axios from "axios";
import { config } from "../../../config";
import Reveal from "../reveal.jsx";

function Home({ setColors }) {
  const [homeData, setHomeData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSearchIsSeccessful, setSearchIsSeccessful] = useState(false);

  useEffect(() => {
    async function getHomeData() {
      try {
        const response = await axios.get(`${config.urlOfBackend}/api/home`);

        const result = response.data.data;

        setHomeData(result);
        setColors(result.color);
        localStorage.setItem("theme", result.color);
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
        document.title = "روهین کد | فروشگاه لوازم دیجیتال";
      }
    }

    getHomeData();
  }, [setColors]);

  return (
    <>
      <Header />
      <main>
        <Search setSearchIsSeccessful={setSearchIsSeccessful} />
        {isSearchIsSeccessful ? (
          ""
        ) : (
          <>
            <Reveal>
              <OfferProduct
                suggestProduct={homeData?.offerProduct ?? []}
                isLoading={isLoading}
              />
            </Reveal>

            <Reveal delay={80}>
              <Category />
            </Reveal>

            <ProductByCategory
              categories={homeData?.categories ?? {}}
              isLoading={isLoading}
            />
          </>
        )}
      </main>
      <Footer active="home" />
    </>
  );
}

export default Home;
