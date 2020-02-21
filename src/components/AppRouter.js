import React from "react";
import { Route, Switch, useLocation } from "react-router-dom";
import Main from "../pages/HomePage/Main";
import ContactPage from "../pages/ContactPage/ContactPage";
import NotFound from "../pages/NotFound/NotFound";
import ProductPage from "../pages/ProductPage/ProductPage";
import ProductCatalog from "../pages/ProductCatalog/ProductCatalog";
import CartPage from "../pages/CardPage/CardPage";
import { TransitionGroup, CSSTransition } from "react-transition-group"
import "./AppRouter.css"

const AppRouters = () => {
  const location = useLocation()
  return (
    <>
      <TransitionGroup>
        <CSSTransition key={location.pathname} classNames="alert" timeout={300} unmountOnExit >
          <Switch location={location}>
            <Route exact path="/" component={Main} />
            <Route exact path="/contact_ass" component={ContactPage} />
            <Route exact path="/products" component={ProductCatalog} />
            <Route exact path="/products/:id" component={ProductPage} />
            <Route exact path="/cart" component={CartPage} />
            <Route component={NotFound} />
          </Switch>
        </CSSTransition>
      </TransitionGroup>
    </>
  );
};
export default AppRouters;
