import React from "react";
import { Switch, Route } from "react-router-dom";
import Main from "../pages/HomePage/Main";
import ContactPage from "../pages/ContactPage/ContactPage";
import NotFound from "../pages/NotFound/NotFound";
import ProductCatalogItem from "../pages/ProductCatalog/ProductCatalogItem";

const AppRouters = () => {
  return (
    <>
      <Switch>
        <Route exact path="/" component={Main} />
        <Route exact path="/contact_ass" component={ContactPage} />
        <Route exact path="/products" component={ProductCatalogItem} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
};
export default AppRouters;
