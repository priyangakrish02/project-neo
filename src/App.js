import React from "react";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import { BookProvider } from "./context/BookContext";

import Navbar from "./components/Navbar";
import BookList from "./components/BookList";
import AddBook from "./components/AddBook";
import BookDetails from "./components/BookDetails";
import UpdateAvailability from "./components/UpdateAvailability";

function App() {
  return (
    <BookProvider>
      <Router>
        <Navbar />
        <Switch>
          <Route exact path="/" component={BookList} />
          <Route path="/add" component={AddBook} />
          <Route path="/book/:id" component={BookDetails} />
          <Route path="/update/:id" component={UpdateAvailability} />
        </Switch>
      </Router>
    </BookProvider>
  );
}

export default App;
