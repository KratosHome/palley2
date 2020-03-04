import React from "react";
import { Route, Switch } from "react-router-dom";
import Main from "../pages/HomePage/Main";
import ContactPage from "../pages/ContactPage/ContactPage";
import NotFound from "../pages/NotFound/NotFound";
import ProductPage from "../pages/ProductPage/ProductPage";
import ProductCatalog from "../pages/ProductCatalog/ProductCatalog";
import CartPage from "../pages/CardPage/CardPage";
import "./AppRouter.css"
import Search from "./Search/Search";

const AppRouters = () => {

  return (
    <>
      <Switch>
        <Route exact path="/" component={Main} />
        <Route exact path="/contact_ass" component={ContactPage} />
        <Route exact path="/products" component={ProductCatalog} />
        <Route exact path="/products/:id" component={ProductPage} />
        <Route exact path="/cart" component={CartPage} />
        <Route exact path="/search" component={Search} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
};
export default AppRouters;
