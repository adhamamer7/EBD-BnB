import Header from "./components/Header.jsx";
import ListingCard from "./components/ListingCard.jsx";
import listings from "./data/listings.js";

function App() {
  const cards = listings.map((listing) => (
<ListingCard key={listing._id} listing={listing} />
));
return (
<main>
  <Header />
  {cards}
</main>
);
}
export default App;
